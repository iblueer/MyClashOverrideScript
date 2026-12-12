function main(config) {
  const prependRules = [
    "DOMAIN,clientservices.googleapis.com,Google",
    "DOMAIN,optimizationguide-pa.googleapis.com,Google",
    "DOMAIN,aida.googleapis.com,Google",
    "DOMAIN-SUFFIX,glic.google.com,Google",
    "DOMAIN,update.googleapis.com,Google",
    "DOMAIN,chromewebdata.googleapis.com,Google",
    "DOMAIN,clients2.google.com,Google",
    "DOMAIN,clients4.google.com,Google",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
