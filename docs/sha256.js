const sha256Pairs = [
  {
    rounds: 44,
    workLog2: 36,
    cv: "187c6167e04ccc958e326ac713794c082d57e4ddd1e1866912fe27fe19d25e01",
    message1:
      "8970ed595c485506b2e31691bfdec12f0646108cc059b20f0d88f3db44066c19" +
      "ea0744423249fb54829af44b5e8287e21104385681f16fde3ace6191bffdf9ee",
    message2:
      "8970ed595c485506b2e31691bfdec12f0646108c85af1d5362cf784a1ee7818c" +
      "92e076febe9c3153609ab44bde8287e21104385681f16fdeae4b1f7710637d4e",
    output: "75fc4e06f5a06f6c2d0056a2c5146359fa3a7da0cf42495003d35490809bad97",
  },
];

function sha256CaseName({ rounds }) {
  return isChinese ? `${rounds} 轮半自由起始碰撞` : `${rounds}-round semi-free-start collision`;
}

function renderSha256Values(list, pair) {
  const workLabel = document.createElement("dt");
  workLabel.textContent = isChinese ? "估算时间复杂度" : "Estimated time complexity";
  const work = document.createElement("dd");
  const workSup = document.createElement("sup");
  workSup.textContent = String(pair.workLog2);
  work.append(
    isChinese ? "约 2" : "≈ 2",
    workSup,
    isChinese
      ? ` 次等效 ${pair.rounds} 轮压缩函数调用`
      : ` equivalent ${pair.rounds}-round compression function calls`
  );

  const specLabel = document.createElement("dt");
  specLabel.textContent = isChinese ? "压缩函数定义" : "Compression function specification";
  const spec = document.createElement("dd");
  const modSup = document.createElement("sup");
  modSup.textContent = "32";
  if (isChinese) {
    spec.append(
      `标准 SHA-256 压缩函数（r = 0..${pair.rounds - 1}），输出 (cv + S_${pair.rounds}) mod 2`,
      modSup,
      "，大端 32 比特字"
    );
  } else {
    spec.append(
      `Standard FIPS 180-4 SHA-256 compression function (r = 0..${pair.rounds - 1}), output (cv + S_${pair.rounds}) mod 2`,
      modSup,
      ", big-endian 32-bit words"
    );
  }

  const fields = [
    [
      isChinese ? "共享链值 cv（cv != IV，32 字节，十六进制）" : "Shared chaining value cv (cv != IV, 32 bytes, hex)",
      pair.cv,
    ],
    [isChinese ? "消息 1（64 字节，十六进制）" : "Message 1 (64 bytes, hex)", pair.message1],
    [isChinese ? "消息 2（64 字节，十六进制）" : "Message 2 (64 bytes, hex)", pair.message2],
    [isChinese ? "共同压缩输出（32 字节，十六进制）" : "Shared compression output (32 bytes, hex)", pair.output],
  ];

  list.replaceChildren(workLabel, work, specLabel, spec);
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

const sha256Page = document.querySelector("[data-sha256]");
if (sha256Page) {
  translatePage({
    pageTitle: "SHA-256 · 许愿式密码分析",
    skip: "跳到正文",
    project: "许愿式密码分析",
    navigation: "网站导航",
    results: "实证结果",
    repository: "代码仓库",
  });
  for (const pair of sha256Pairs) {
    const record = document.getElementById(`record-${pair.rounds}`);
    if (!record) continue;
    record.querySelector("h2").textContent = sha256CaseName(pair);
    renderSha256Values(record.querySelector("dl"), pair);
  }
}
