const sha256Pairs = [
  {
    rounds: 45,
    cv: "724405547a26e34e5f29dc65e0bcc5eaad06c08ef950be4d63f0e39e124fe773",
    message1:
      "c89e4cb62f6beafc9083dfc114d766a0b3720402227a2e956c6aaf119f369dfb" +
      "568e79885ffe53cd3c079e22a2f8f7f4b903e78796f27f49897475f32d3d7880",
    message2:
      "c89e4cb62f6beafc9083dfc114d766a0b3720402227a2e950117acc66558839d" +
      "35ae82c7f56bc4562fd25a2982f8f7f43903e78796f27f49897475f3b9b80666",
    output: "238e6e1908426cde677e6864738cc9aee41d50b878848928c4300821ccea5d5d",
  },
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
  const headerItems = [];
  if (pair.workLog2 != null) {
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
    headerItems.push(workLabel, work);
  }

  const specLabel = document.createElement("dt");
  specLabel.textContent = isChinese ? "压缩函数定义" : "Compression function specification";
  const spec = document.createElement("dd");
  const modSup = document.createElement("sup");
  modSup.textContent = "32";
  if (isChinese) {
    spec.append(
      `标准 SHA-256 压缩函数（r = 0..${pair.rounds - 1}），输出 (cv + S_${pair.rounds}) mod 2`,
      modSup,
      `，大端 32 比特字；第 ${pair.rounds + 1} 轮输出不再碰撞`
    );
  } else {
    spec.append(
      `Standard FIPS 180-4 SHA-256 compression function (r = 0..${pair.rounds - 1}), output (cv + S_${pair.rounds}) mod 2`,
      modSup,
      `, big-endian 32-bit words; outputs differ after ${pair.rounds + 1} rounds`
    );
  }
  headerItems.push(specLabel, spec);

  const fields = [
    [
      isChinese ? "共享链值 cv（cv != IV，32 字节，十六进制）" : "Shared chaining value cv (cv != IV, 32 bytes, hex)",
      pair.cv,
    ],
    [isChinese ? "消息 1（64 字节，十六进制）" : "Message 1 (64 bytes, hex)", pair.message1],
    [isChinese ? "消息 2（64 字节，十六进制）" : "Message 2 (64 bytes, hex)", pair.message2],
    [isChinese ? "共同压缩输出（32 字节，十六进制）" : "Shared compression output (32 bytes, hex)", pair.output],
  ];

  list.replaceChildren(...headerItems);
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
