function main(config) {
  const prependRules = [
    "DOMAIN,apps.apple.com,GLOBAL",
    "DOMAIN,itunes.apple.com,GLOBAL",
    "DOMAIN,macappstore.apple.com,GLOBAL",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
