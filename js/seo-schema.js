const seoSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'PVC Solutions HN',
  url: 'https://pvcsolution.online/',
  logo: 'https://pvcsolution.online/img/brand/favicon.png',
  image: 'https://pvcsolution.online/img/brand/og-image.jpg',
  telephone: '+50494078458',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Pedro Sula',
    addressCountry: 'HN'
  },
  areaServed: 'Honduras',
  description: 'Venta de cielos falsos, tablilla PVC, WPC, cornisas y accesorios para construccion.'
};

const schemaScript = document.createElement('script');
schemaScript.type = 'application/ld+json';
schemaScript.textContent = JSON.stringify(seoSchema);
document.head.appendChild(schemaScript);
