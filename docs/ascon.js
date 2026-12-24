const asconPairs = [
  {
    rounds: 2,
    message1:
      "211ce4b65dc512b2b32808bce35058c843ce28032f94796387e0ee05d2942e3a" +
      "ce71a694861a1c000000000000000000",
    message2:
      "211ce4b65dc512b2b32808bce35058c843ce28032f94796387e0ee05d2942e3a" +
      "75f0b39f5f3f1f45bad753115ed871f5",
    output: "43ec27c5c7b3d4860fe005a02ceef7647df99081ad16e501b6942a93bd7bac7c",
  },
];

function asconCaseName({ rounds }) {
  return isChinese ? `${rounds} 轮标准 IV 碰撞` : `${rounds}-round standard-IV collision`;
}

function renderAsconValues(list, pair) {
  const specLabel = document.createElement("dt");
  specLabel.textContent = isChinese ? "算法与核验说明" : "Specification and verification";
  const spec = document.createElement("dd");
  spec.textContent = isChinese
    ? `NIST SP 800-232 Ascon-Hash256[${pair.rounds}r]（初始化、吸收和挤出阶段均采用 ${pair.rounds} 轮置换及最后两个轮常数 0x5a、0x4b，小端序，0x01 || 0x00* 填充）；吸收 6 个速率分组后全 320 比特内部状态完全一致。`
    : `NIST SP 800-232 Ascon-Hash256[${pair.rounds}r] (${pair.rounds}-round permutation using the last two round constants 0x5a and 0x4b for initialization, absorbing, and squeezing; little-endian with 0x01 || 0x00* padding); full 320-bit internal state collision after 6 rate blocks.`;

  const fields = [
    [isChinese ? "消息 1（48 字节，十六进制）" : "Message 1 (48 bytes, hex)", pair.message1],
    [isChinese ? "消息 2（48 字节，十六进制）" : "Message 2 (48 bytes, hex)", pair.message2],
    [isChinese ? "共同哈希值（32 字节，十六进制）" : "Shared hash (32 bytes, hex)", pair.output],
  ];

  list.replaceChildren(specLabel, spec);
  for (const [label, hex] of fields) {
    const term = document.createElement("dt");
    term.textContent = label;
    const value = document.createElement("dd");
    const code = document.createElement("code");
    code.textContent = hex;
    value.append(code);
    list.append(term, value);
  }
}

const asconPage = document.querySelector("[data-ascon]");
if (asconPage) {
  translatePage({
    pageTitle: "Ascon-Hash256 · 许愿式密码分析",
    skip: "跳到正文",
    project: "许愿式密码分析",
    navigation: "网站导航",
    results: "实证结果",
    repository: "代码仓库",
  });
  for (const pair of asconPairs) {
    const record = document.getElementById(`record-${pair.rounds}`);
    if (!record) continue;
    record.querySelector("h2").textContent = asconCaseName(pair);
    renderAsconValues(record.querySelector("dl"), pair);
  }
}
