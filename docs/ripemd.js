const ripemdPairs = [
  {
    bits: 128,
    steps: 64,
    workLog2: [49.3, 50.2],
    message1:
      "83b0d2d2700f2ff7aae65e83f62537ae3e88745128d2b18ddce04f01709b08d9088c5cef6044aafbf1aab1e75c6eb4e379150bfe384c49bdd7983111ab7ae437",
    message2:
      "83b0d2d2700f2ff7aae65e83f62537ae3e88745128d2b18ddce04f01709b08d9088c5cef6044aafbf1aab1e75c6eb4e379150bfe384c49bdd7983191ab7ae437",
    output: "cf3fc2d3d393d00095ccbd7e18f47e73",
  },
  {
    bits: 160,
    steps: 50,
    workLog2: null,
    message1:
      "b3ed502db2112c1406ce0dcf810b6e5c80488e8ce1500eb9bb49a501d7aa003a25390204c8ce27b2a250ac8b6d902db6592830727fe5ece84f346455a92ea9cd" +
      "5f42029a8dc748d3a54207349733741700971fe1582dee3a19df0dc0ed8d7668070bd52324804ea0cb126452069d0d1bfa1a5821769f585cb55014f91a91df4a" +
      "781a1669eaeb426fa84e1f459ce9855740a06baf5f6f762771d00bc141a9f8ccc7eebe3b34ad41a5c39350090dd58ec172a54eba29409059a7edd0110b30b5a4" +
      "8dd4d48e4668a54f3c32be6e701d5e2c783781c9f90d0022f62601101fe021b16ff5875df404db4589839a81fc9217c071be499c6bc17c854b7ab543b43c6ab2" +
      "0e70a6311d5a36aef5d9b6752c6f3e5c46611de84450fa8dbebea5adde0749f93738f3185c2d79eb246f294dfa1aeb47ee87b29aa5f9ee02d6b3c3419a00fc36" +
      "8c52156a44b1430f292a1bea1d1e723672f341c250812df3c2207f3db9b41d6d1d379ba7390e3363374dca7056b7b60870a342cde59d667e5c6d6eba0053dc88" +
      "b70faf326e0ac9200b023efdec206d1f0eed27384b1e528435be96e754bdb7239e1776f396c880b056246507d95ad3599dd527ac0e9a3026b175d78876af296c",
    message2:
      "b3edd02cb2112c1406ce0dcf810b6e5c80488e8ce1500eb9bb49a501d7aa003a25390204c8ce27b2a250ac8b6d902db6592830727fe5ece84f346455a92ea9cd" +
      "5f42029a8dc748d3a54207349733741700971fe1582dee3a19df0dc0ed8d7668070bd52324804ea0cb126452069d0d1bfa1a5821769f5858b55014f91a91df4a" +
      "781a1669eaeb426fa84e1f459ce9855740a06baf5f6f762771d00bc141a9f8ccc7eebe3b34ad41a5c39350090dd58ec172a54eba29408f59a7edd0110b30b5a4" +
      "8dd4d48e4668a54f3c32be6e701d5e2c783781c9f90d0022f62601101fe021b16ff5875df404db4589839a81fc9217c071be499c6bc18c854b7ab543b43c6ab2" +
      "0e70a6311d5a36aef5d9b6752c6f3e5c46611de84450fa8dbebea5adde0749f93738f3185c2d79eb246f294dfa1aeb47ee87b29aa9f9ee02d6b3c3419a00fc36" +
      "8c52156a44b1430f292a1bea1d1e723672f341c250812df3c2207f3db9b41d6d1d379ba7390e3363374dca7056b7b60870a342cde79d667e5c6d6eba0053dc88" +
      "b70faf326e0ac9200b023efdec206d1f0eed27384b1e528435be96e754bdb7239e1776f396c880b056246507d95ad3599dd527ac0e9a3126b175d78876af296c",
    output: "7734db6b597760a1dab8cd58aa6cef0a1808676d",
  },
  {
    bits: 160,
    steps: 48,
    workLog2: [35.21, 35.68],
    message1:
      "55f74861e46acefa116eac0eab2abec379657382bf9de817b2d33355350656e8a76bc374b26b0aaca60b93ece540c25f454acc13ba60c41f70b9189fbe092162" +
      "c4eb020b5e24a84092fd11b8dd74056c6891f4bbc3168c3aa2c55fafa4005db3e30ba14d868d6838b60cdd1b848f49240ded4bcfa81f4ee1ef450521a23dbef4" +
      "e621f978cbbfcef497280fb2aacf9c09f0525d7bfaa316966a18b8b8be498e77b9eac8648df00b522159cc4f63d920e9e33a068639ad1bb7e2dfc2fde7042c53" +
      "f36e2728152e11a841ee8eec14a1f459075fbab47014cac9f5fa89c4b0d247aa331daf813c7d154d889d355ca69321977c8a329f1e1ec7459c2faed87902d7dd" +
      "ade7548f4c4a87ca6e6d2e493b37a7072e4d4f9a5b2b767af317c5a3ed13e6afddb8aa2d643712170c72f6a980d7b911e5d844c25340e5f2496d1e91181a51eb",
    message2:
      "55f64861e46acefa116eac0eab2abec379657382bf9de817b2d33355350656e8a76bc374b26b0aaca60b93ece540c25f454acc13ba60c41f70b9189fbe092162" +
      "c4eb020b5e24a84092fd11b8dd74056c6891f4bbc3168c3aa2c55fafa4005db3e30ba14d868d6838b60cdd1b848f49240ded4bcf981f4ee1ef450521a23dbef4" +
      "e621f978cbbfcef497280fb2aacf9c09f0525d7bfaa316966a18b8b8be498e77b9eac8648df00b522159cc4f63d920e9e33a068639ad1bbbe2dfc2fde7042c53" +
      "f36e2728152e11a841ee8eec14a1f459075fbab47014cac9f5fa89c4b0d247aa331daf813c7d154d889d355ca69321977c8a329f1e1ec6459c2faed87902d7dd" +
      "ade7548f4c4a87ca6e6d2e493b37a7072e4d4f9a5b2b767af317c5a3ed13e6afddb8aa2d643712170c72f6a980d7b911e5d844c25340e572496d1e91181a51eb",
    output: "f25a677ad54ecfc253f008a945f19b248d54a041",
  },
  {
    bits: 160,
    steps: 47,
    workLog2: [37.81, 38.51],
    message1:
      "90ec50a1bb2ffc9cc4d2429debae02484a26b77bb9317902e838513daf839494bf305ff394406b871a11440d9334a3979d851d90404e58cfe7c4c4d13da936f7" +
      "a68e97640498ea62892826f547679fb6767436c253da4ce73feb23422bef515c6464ce762334c7240cce1e3f33dc96903ea3d5fcdd8c71e7064caef4b278eb48" +
      "75b6462e131e64a4c28ccd78877a13435e23945bbc685d516c8dcf5a9fb05a94ec26bd38b151f1d6f82f0a09060b45fb9703b2dcb3d359fe727af91cd206e8c3" +
      "b34aa38887cb112b61f7eb659c10179108a64a3b09dc49f5ce625a77fa37e0afebbba86d2d8f5f5639996604c5a9e3f6bee298f6636de725b996d759b0f059b2" +
      "9e319e1fb5ec3540699b551ee9eb7bf347ff5ae4805d6cfd0dd75c355c463fb65b3fb92b4739340243cb6586e8bf9d7284e2b94ac92545b334f6309aec54efae" +
      "0f3b62cb88dcc416babcc8848e31725a5dd400b658d94eed5db78ddd7ed885630b0d5c385c651727bcf7bc9eb9759de4159b3d1ba7a26fd87e23d203462cbd7e" +
      "bd953f28c342617fae53916448b77ee3071c24ea0dfc6e417283ed3b185a2db4014199068c46635f854d97e7f757c81ac55b888ef1d9af15ca2000592b6e4bab" +
      "fc7e75168a5ac1f06857fba1a5352b7015e64c4b6174f832ba6aa3e8651224a03417455e74f58b9bcccc74ecdbe7579398e0973815ad502b30a1895a6c697afe",
    message2:
      "90ed50a1bb2ffc9cc4d2429debae02484a26b77bb9317902e838513daf839494bf305ff394406b871a11440d9334a3979d851d90404e58cfe7c4c4d13da936f7" +
      "a68e97640498ea62892826f547679fb6767436c253da4ce73feb23422bef515c6464ce762334c7240cce1e3f33dc96903ea3d5fcdd8c7167064caef4b278eb48" +
      "75b6462e131e64a4c28ccd78877a13435e23945bbc685d516c8dcf5a9fb05a94ec26bd38b151f1d6f82f0a09060b45fb9703b2dcb3535afe727af91cd206e8c3" +
      "b34aa38887cb112b61f7eb659c10179108a64a3b09dc49f5ce625a77fa37e0afebbba86d2d8f5f5639996604c5a9e3f6bee298f6236de725b996d759b0f059b2" +
      "9e319e1fb5ec3540699b551ee9eb7bf347ff5ae4805d6cfd0dd75c355c463fb65b3fb92b4739340243cb6586e8bf9d7284e2b94ac9e544b334f6309aec54efae" +
      "0f3b62cb88dcc416babcc8848e31725a5dd400b658d94eed5db78ddd7ed885630b0d5c385c651727bcf7bc9eb9759de4159b3d1ba7b26fd87e23d203462cbd7e" +
      "bd953f28c342617fae53916448b77ee3071c24ea0dfc6e417283ed3b185a2db4014199068c46635f854d97e7f757c81ac55b888ef1d9af95ca2000592b6e4bab" +
      "fc7e75168a5ac1f06857fba1a5352b7015e64c4b6174f832ba6aa3e8651224a03417455e74f58b9bcccc74ecdbe7579398e09738152d512b30a1895a6c697afe",
    output: "2fac7b1be9bd954855c394c08b8e9cb0d49accf3",
  },
];

function ripemdCaseName({ bits, steps }) {
  if (bits === 128) {
    return isChinese ? `${steps} 步半自由起始碰撞` : `${steps}-step semi-free-start collision`;
  }
  return isChinese ? `${steps} 步标准 IV 碰撞` : `${steps}-step standard-IV collision`;
}

function renderRipemdValues(list, pair) {
  const outputLabel = pair.bits === 128
    ? (isChinese ? "共同压缩输出" : "Shared compression output")
    : (isChinese ? "共同哈希值" : "Shared hash");
  const fields = [
    [isChinese ? "消息 1" : "Message 1", pair.message1],
    [isChinese ? "消息 2" : "Message 2", pair.message2],
    [outputLabel, pair.output],
  ];

  const workLabel = document.createElement("dt");
  workLabel.textContent = isChinese ? "估算时间复杂度" : "Estimated time complexity";
  const work = document.createElement("dd");
  if (pair.workLog2) {
    const [low, high] = pair.workLog2.map(exponent => {
      const sup = document.createElement("sup");
      sup.textContent = exponent;
      return sup;
    });
    work.append("2", low, "–2", high, isChinese
      ? ` 次等效 ${pair.steps} 步压缩函数调用`
      : ` equivalent ${pair.steps}-step compression function calls`);
  } else {
    work.textContent = isChinese ? "暂未报告（7 个分组）" : "Not reported for the 7-block pair";
  }
  list.replaceChildren(workLabel, work);
  for (const [label, hex] of fields) {
    const term = document.createElement("dt");
    term.textContent = isChinese ? `${label}（十六进制）` : `${label} (hex)`;
    const value = document.createElement("dd");
    const code = document.createElement("code");
    code.textContent = hex;
    value.append(code);
    list.append(term, value);
  }
}

const ripemdPage = document.querySelector("[data-ripemd-bits]");
if (ripemdPage) {
  translatePage({
    skip: "跳到正文",
    project: "许愿式密码分析",
    navigation: "网站导航",
    results: "实证结果",
    repository: "代码仓库",
  });
  for (const pair of ripemdPairs) {
    if (pair.bits !== Number(ripemdPage.dataset.ripemdBits)) continue;
    const record = document.getElementById(`record-${pair.steps}`);
    record.querySelector("h2").textContent = ripemdCaseName(pair);
    renderRipemdValues(record.querySelector("dl"), pair);
  }
}
