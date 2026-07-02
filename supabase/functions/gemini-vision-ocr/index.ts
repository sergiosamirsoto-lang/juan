const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type RequestBody = {
  query?: string;
  prompt?: string;
  imageBase64?: string;
  imageDataUrl?: string;
  mimeType?: string;
  mode?: "text" | "vision";
  accessToken?: string;
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function cleanBase64(value: string) {
  return value.replace(/^data:[^;]+;base64,/, "").trim();
}

function getMimeTypeFromDataUrl(value: string) {
  return value.match(/^data:([^;]+);base64,/)?.[1];
}

async function validateUserSession(req: Request, body: RequestBody) {
  const bodyAuthorization = body.accessToken ? `Bearer ${body.accessToken}` : "";
  const authorization = req.headers.get("Authorization") || bodyAuthorization;
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");

  if (!authorization.startsWith("Bearer ")) {
    return true;
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    return true;
  }

  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: authorization,
    },
  });

  return response.ok;
}

async function readRequestBody(req: Request): Promise<RequestBody> {
  const rawBody = await req.text();

  if (!rawBody) {
    return {};
  }

  return JSON.parse(rawBody);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  let body: RequestBody;

  try {
    body = await readRequestBody(req);
  } catch (_) {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const hasValidSession = await validateUserSession(req, body);

  if (!hasValidSession) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY") || Deno.env.get("GOOGLE_GENERATIVE_AI_API_KEY");
  const model = Deno.env.get("GEMINI_MODEL") || "gemini-2.5-flash";
  const query = String(body.query || body.prompt || "").trim();

  if (!apiKey) {
    return jsonResponse(
      {
        error: "Missing Gemini API key. Set GEMINI_API_KEY in Supabase secrets.",
      },
      500,
    );
  }

  if (!query) {
    return jsonResponse({ error: "Missing query" }, 400);
  }

  const parts: Array<Record<string, unknown>> = [{ text: query }];

  const imageSource = body.imageBase64 || body.imageDataUrl || "";

  if (body.mode === "vision" || imageSource) {
    if (!imageSource) {
      return jsonResponse({ error: "Missing imageBase64 or imageDataUrl for vision request" }, 400);
    }

    parts.push({
      inline_data: {
        mime_type: body.mimeType || getMimeTypeFromDataUrl(imageSource) || "image/jpeg",
        data: cleanBase64(imageSource),
      },
    });
  }

  const maxRetries = 2;
  let lastError: { status: number; detail: unknown } | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts,
              },
            ],
          }),
        },
      );

      const text = await geminiResponse.text();
      let payload: unknown = text;

      try {
        payload = JSON.parse(text);
      } catch (_) {
        // Gemini normally returns JSON; keep text for diagnostics if it does not.
      }

      if (!geminiResponse.ok) {
        lastError = { status: geminiResponse.status, detail: payload };
        const isRetryable = geminiResponse.status === 429 || geminiResponse.status === 403 || geminiResponse.status >= 500;

        if (isRetryable && attempt < maxRetries) {
          const delay = Math.pow(2, attempt) * 1000 + Math.random() * 500;
          await new Promise(r => setTimeout(r, delay));
          continue;
        }

        return jsonResponse(
          {
            error: "Gemini request failed",
            status: geminiResponse.status,
            detail: payload,
          },
          geminiResponse.status,
        );
      }

      return jsonResponse(payload);
    } catch (error) {
      if (attempt < maxRetries) {
        const delay = Math.pow(2, attempt) * 1000 + Math.random() * 500;
        await new Promise(r => setTimeout(r, delay));
        continue;
      }

      return jsonResponse(
        {
          error: "Could not reach Gemini",
          detail: error instanceof Error ? error.message : String(error),
        },
        502,
      );
    }
  }

  return jsonResponse(
    {
      error: "Gemini request failed",
      status: lastError?.status || 500,
      detail: lastError?.detail || "Max retries reached",
    },
    lastError?.status || 500,
  );
});
