function main(config) {
  const prependRules = [
    "AND,((NETWORK,UDP),(DST-PORT,443)),REJECT",
    "DOMAIN-SUFFIX,jiguang.cn,DIRECT",
    "DOMAIN-SUFFIX,lunz.cn,DIRECT",
    "DOMAIN-SUFFIX,ac.lunz.cn,DIRECT",
    "DOMAIN-SUFFIX,lunztech.cn,DIRECT",
    "DOMAIN-SUFFIX,umeng.com,DIRECT",
    "DOMAIN-SUFFIX,kreadoai.com,GLOBAL",
    "DOMAIN-SUFFIX,railgun.tech,DIRECT",
    "DOMAIN-SUFFIX,maemo.cc,DIRECT",
    "DOMAIN-SUFFIX,www.affinity.studio,GLOBAL",
    "DOMAIN-SUFFIX,uspto.report,GLOBAL",
    "DOMAIN-SUFFIX,flomoapp.com,DIRECT",
    "IP-CIDR,8.129.8.190/32,DIRECT",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
