function main(config) {
  config["rule-providers"] = {
    ...(config["rule-providers"] || {}),
    github: {
      type: "http",
      behavior: "classical",
      url: "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/GitHub/GitHub.yaml",
      path: "./ruleset/github.yaml",
      interval: 86400,
    },
    openai: {
      type: "http",
      behavior: "classical",
      url: "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/OpenAI/OpenAI.yaml",
      path: "./ruleset/openai.yaml",
      interval: 86400,
    },
    gemini: {
      type: "http",
      behavior: "classical",
      url: "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Gemini/Gemini.yaml",
      path: "./ruleset/gemini.yaml",
      interval: 86400,
    },
    claude: {
      type: "http",
      behavior: "classical",
      url: "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Claude/Claude.yaml",
      path: "./ruleset/claude.yaml",
      interval: 86400,
    },
  };

  const prependRules = [
    // maemoRules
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

    // appstoreRules
    "DOMAIN,apps.apple.com,GLOBAL",
    "DOMAIN,itunes.apple.com,GLOBAL",
    "DOMAIN,macappstore.apple.com,GLOBAL",

    // hsbchkRules
    "DOMAIN-SUFFIX,hsbc.com.hk,DIRECT",
    "DOMAIN-SUFFIX,hsbc.com.cn,DIRECT",
    "DOMAIN-KEYWORD,hsbc,DIRECT",
    "DOMAIN-KEYWORD,hsbc.com,DIRECT",
    "DOMAIN-SUFFIX,hsbc.com,DIRECT",
    "DOMAIN-KEYWORD,rewardplus,DIRECT",
    "DOMAIN-SUFFIX,payme.com.hk,DIRECT",
    "DOMAIN,hsbchkm.hsbc.com.hk,DIRECT",

    // AIDeveloperRules - 国内服务直连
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
    "DOMAIN-SUFFIX,qiniu.com,DIRECT",
    "DOMAIN-SUFFIX,qiniup.com,DIRECT",
    "DOMAIN-SUFFIX,qnaigc.com,DIRECT",
    "DOMAIN-SUFFIX,aliyuncs.com,DIRECT",
    "DOMAIN-SUFFIX,deepseek.com,DIRECT",
    "DOMAIN-SUFFIX,moonshot.cn,DIRECT",
    "DOMAIN-SUFFIX,bigmodel.cn,DIRECT",

    // AIDeveloperRules - AI Developer 服务按用途分组
    "RULE-SET,github,Default Proxy",
    "RULE-SET,claude,Claude",
    "RULE-SET,openai,OpenAI",
    "RULE-SET,gemini,Google",
    "DOMAIN-SUFFIX,gemini.google,Google",
    "DOMAIN-SUFFIX,gemini.gstatic.com,Google",
    "DOMAIN,geminiweb-pa.clients6.google.com,Google",
    "DOMAIN,alkalicore-pa.clients6.google.com,Google",
    "DOMAIN,alkalimakersuite-pa.clients6.google.com,Google",
    "DOMAIN,robinfrontend-pa.googleapis.com,Google",
    "DOMAIN,geller-pa.googleapis.com,Google",
    "DOMAIN,proactivebackend-pa.googleapis.com,Google",
    "DOMAIN,aisandbox-pa.googleapis.com,Google",
    "DOMAIN-SUFFIX,generativelanguage.googleapis.com,Google",
    // Mihomo/FlClash 通配兜底 & Android Gemini App 包名
    "DOMAIN-REGEX,^.*-pa\\.clients6\\.google\\.com$,Google",
    "DOMAIN-REGEX,^.*-pa\\.googleapis\\.com$,Google",
    "PROCESS-NAME,com.google.android.apps.bard,Google",
    "PROCESS-NAME,com.google.android.googlequicksearchbox,Google",
    "PROCESS-NAME,agy,Google",
    "PROCESS-NAME,language_server,Google",
    "DOMAIN,muse.ai,Default Proxy",
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
