function main(config) {
  const prependRules = [
    "DOMAIN-SUFFIX,coze.cn,DIRECT",
    "DOMAIN-SUFFIX,coze.com,DIRECT",
    "DOMAIN-SUFFIX,volcengine.com,DIRECT",
    "DOMAIN-SUFFIX,volces.com,DIRECT",
    "DOMAIN-SUFFIX,byteimg.com,DIRECT",
    "DOMAIN-SUFFIX,bytednsdoc.com,DIRECT",
    "DOMAIN-SUFFIX,bytecdntp.com,DIRECT",
    "DOMAIN-SUFFIX,byteoversea.com,DIRECT",
    "DOMAIN-SUFFIX,bytedance.com,DIRECT",
    "DOMAIN-SUFFIX,bytedance.org,DIRECT",
    "DOMAIN-KEYWORD,tos-cn,DIRECT",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
