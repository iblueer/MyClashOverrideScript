function main(config) {
  const prependRules = [
    "DOMAIN-SUFFIX,ccb.com,DIRECT",
    "DOMAIN-SUFFIX,ccb.cn,DIRECT",
    "DOMAIN-SUFFIX,ccb.com.cn,DIRECT",
    "DOMAIN-SUFFIX,ccbft.com,DIRECT",
    "DOMAIN-SUFFIX,chinamworld.com,DIRECT",
    "DOMAIN-SUFFIX,ccb-life.com.cn,DIRECT",
    "DOMAIN-SUFFIX,ccblife-ins.com,DIRECT",
    "DOMAIN-SUFFIX,ccbfund.cn,DIRECT",
    "DOMAIN-SUFFIX,ccbfund.com,DIRECT",
    "DOMAIN-SUFFIX,ccbhome.cn,DIRECT",
    "DOMAIN-SUFFIX,ccbfutures.com,DIRECT",
    "DOMAIN-SUFFIX,ccbleasing.com,DIRECT",
    "DOMAIN-SUFFIX,ccbtrust.com.cn,DIRECT",
    "DOMAIN-SUFFIX,ccbintl.com.hk,DIRECT",
    "DOMAIN-SUFFIX,ccbcos.com,DIRECT",
    "DOMAIN-SUFFIX,ccbse.com,DIRECT",
    "PROCESS-NAME,com.chinamworld.main,DIRECT",
    "PROCESS-NAME,com.ccb.longjiLife,DIRECT",
    "PROCESS-NAME,com.ccb.companybank,DIRECT",
    "PROCESS-NAME,com.ccb.leye,DIRECT",
    "PROCESS-NAME,com.ccbhome.lanhai,DIRECT",
    "PROCESS-NAME,com.ccb.rris,DIRECT",
  ];

  const fakeIpFilters = [
    "+.ccb.com",
    "+.ccb.cn",
    "+.ccb.com.cn",
    "+.ccbft.com",
    "+.chinamworld.com",
    "+.ccb-life.com.cn",
    "+.ccblife-ins.com",
    "+.ccbfund.cn",
    "+.ccbfund.com",
    "+.ccbhome.cn",
    "+.ccbfutures.com",
    "+.ccbleasing.com",
    "+.ccbtrust.com.cn",
    "+.ccbintl.com.hk",
    "+.ccbcos.com",
    "+.ccbse.com",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];

  if (config.dns) {
    const existing = Array.isArray(config.dns["fake-ip-filter"])
      ? config.dns["fake-ip-filter"]
      : [];
    config.dns["fake-ip-filter"] = [...new Set([...existing, ...fakeIpFilters])];
  }

  return config;
}
