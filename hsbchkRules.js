function main(config) {
  const prependRules = [
    "DOMAIN-SUFFIX,hsbc.com.hk,DIRECT",
    "DOMAIN-SUFFIX,hsbc.com.cn,DIRECT",
    "DOMAIN-KEYWORD,hsbc,DIRECT",
    "DOMAIN-KEYWORD,hsbc.com,DIRECT",
    "DOMAIN-SUFFIX,hsbc.com,DIRECT",
    "DOMAIN-KEYWORD,rewardplus,DIRECT",
    "DOMAIN-SUFFIX,payme.com.hk,DIRECT",
    "DOMAIN,hsbchkm.hsbc.com.hk,DIRECT",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
