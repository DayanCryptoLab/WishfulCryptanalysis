const sha512Pairs = [
  {
    steps: 44,
    cv:
      "3e3c9bf26c65de8f04862dd019bf1c39d41e77a409288f5b560b4fcc65a6176f" +
      "7f88d573efeb2eaa4a83ed6a88672975ce207977b11d948f6c0dc23b565c7381",
    message1:
      "9f628c298ee99afb52f7c276f8abb1d9f35c43c16bc9e7b3593b945360a64345" +
      "7b833873fe0a5126933f5e59ebadce371f29f74ab7c7a63d1c4b8f5d24bb5005" +
      "d1a9764da3ae3361e8862d0d5ac0c422bda2fe91701b9a61ed20de2b18158a4c" +
      "ea56315da441d831ee4fa1bf32703f9401a0b0aee06c268e4957647d50d5bed3",
    message2:
      "9f628c298ee99afb52f7c276f8abb1d9f35c43c16bc9e7b3593b945360a64345" +
      "9cc7f99c79632babf202ef78a99cbd601705be3038b5ee478d6b16fc75b7bf38" +
      "9e57df33c4f999e0e87a2cfd3c024423bda2feb1f09b9a61ed20de6b98158a48" +
      "ea5631dda441d83110484edc79c9aaea68c68ff25aa5aa585d5b029206d2d53e",
    output:
      "869052d31352b740489c27cca8e1bb8488e0f0c1bcae7521f2301e62d7ba722d" +
      "06fc548f2e411db8c7c17ed91d86f5c2db350d09b84c9d0744fa836eaa447979",
  },
  {
    steps: 43,
    cv:
      "829ac53df57a3ae3977781a0d295f7f56175a8f479ad45cbaae6a738c4479709" +
      "ea542dbd4132c99d6b2d405469f94f0fc9e47ed40a070af46b4851fe65869151",
    message1:
      "0a3c6a0fcc4c74e947048b8c7c63a02e80f0376cf2b560e599adefe9304915e9" +
      "7a742b5a8fa122bf62d4de9eaadd788849a2bdc321630620fb5655612880a2fa" +
      "89f1c07ac4a92f4d9d8f97a63c6a019f47a7a551e2361f5fdb3e35c4aafb13d4" +
      "2c2066b6ee655fc839fda80f7849449165d201d793ba633f42ea66aac65a9c43",
    message2:
      "0a3c6a0fcc4c74e947048b8c7c63a02e80f0376cf2b560e5cf017935644af01f" +
      "1549e22975e969ec00e670439ee8cf1f4ebb331a1e95dc410b177dc331a805d3" +
      "6809f879d30e3749a5a797a83c9201a14fa7a555fa361f5fdb3e35ccaafb13dc" +
      "ab320be92139688ad993313c7cbb7a63e53d54825417e29e6de23a3b22da9bd5",
    output:
      "7f7e4ba50090e2b991ba4bda70e1244a6afbd4ccd5c32f8d345bd9e61319cd7d" +
      "4e978b4b16db62914c64d48bd34e8528ab076d770e9679c7a725afc04caff76e",
    paddedOutput:
      "e3900f5204bd9d87cc1443ff8b0779ac4522c15079a6f5cdc9533b96740d360b" +
      "628ab3b9914f6b37319621aaf2bb8def25e9fa832c764ab8a9b3b56135cfd838",
  },
  {
    steps: 42,
    cv:
      "41c8ec26d07277b8785a13d2a7e53477ab48fc809c8bdd04ab0a4ac7adc30070" +
      "b04736cdb9c44eff874e3671b469d6c935ebbc5fe833aee4e53770a2ffbec888",
    message1:
      "fae7646d9434f102cfbfbde841600ccd4c2b62a68f756aeec98ed24b6f8154c6" +
      "3991a42bfc60bedc20d3fe0ff279791d4fa3ec0ce4623f67e5b581949557394c" +
      "a994caf4ea6d6c5e705226fe2b8e6c570957c2231b78631a7f9059f2e6a37e82" +
      "eb589c90d0b224acc0d63bafa5ecbf0e460c90f51d864f8d4bdd1f6557f8078c",
    message2:
      "fae7646d9434f102cfbfbde841600ccd1a004686f65419dd72c35f94cc357769" +
      "3e1767c2c48b811285e979cd109da4477885b65c5823d56e541c6f926bdd502c" +
      "a74747dfe348642ecfaf32fc357e5c57432cf090df829d1e00e4804afee61503" +
      "f05adde7d12aa4aec2de8bb1e76cbf0a4e2cd1759d864f8d5bfd5fe557f8078c",
    output:
      "142ce86008a838f4d1c1a30cc7d755e5695458ca18cb1045a25c7f2ef2dc09ee" +
      "07f29e9941b82a1331abf9b281ceeef2cc18f24c7a1fc9c4e0a826706a62e6c0",
    paddedOutput:
      "41cfe387148f566ebeeecb53c8a3c6978e93c42aaedcd71f2df6413fc366a523" +
      "99ce528f25212421b94979ca20818fd47647240d2edff84cf4c16db7b3973e63",
  },
  {
    steps: 41,
    cv:
      "2bcfd54480890f7e7d286b72f3d1a9e81e6b3f02552a026936f03165e6553481" +
      "70ea3d6ca84b64be77c49a66cac95d832c0c8b49159de9c324cb5187303f7be7",
    message1:
      "6328f8d4f46ef1e47a22540d48365f40af3619da9f10fa36486966787cfc4348" +
      "c10cd317e7058e147c047afbbc360f1cc94f2a1e434933540abd813f9675b001" +
      "3603a4466af3a2f7a8485f536b0541c48a21f4dcb049a66c915f68dc0e8ae761" +
      "5f9952bc0340d0058a693a945e185f9606833fab23d26681a2622dd08c677ff8",
    message2:
      "c45bd1978e333c367d184dcc94737f798a9daad3072be0d2e9fb5b2c77b0df51" +
      "deef886d81ea27cea6ee84dda23911afa41fc09d758185c5ca580f18e0cd472d" +
      "93eaef8c4355a126ba766d6bb60f426fd021d0541d9945ff7b22382f0e2a675f" +
      "91b7d6585dc0d0091170454dde185f96f6b1ba2b23d26681825fadd08c677ff8",
    output:
      "0b448be61ce5bf547d2b7f3018548574e3cb332fda7774d021382b2db90f3763" +
      "9f8e51e35106bbe5205b07848a181e0761f136670c3fe28a625ea4db4ef91410",
  },
];

function sha512CaseName({ steps }) {
  return isChinese ? `${steps} 步半自由起始碰撞` : `${steps}-step semi-free-start collision`;
}

function renderSha512Values(list, pair) {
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
        ? ` 次等效 ${pair.steps} 步压缩函数调用`
        : ` equivalent ${pair.steps}-step compression function calls`
    );
    headerItems.push(workLabel, work);
  }

  const specLabel = document.createElement("dt");
  specLabel.textContent = isChinese ? "压缩函数定义" : "Compression function specification";
  const spec = document.createElement("dd");
  const modSup = document.createElement("sup");
  modSup.textContent = "64";
  if (isChinese) {
    spec.append(
      `标准 SHA-512 压缩函数（r = 0..${pair.steps - 1}），输出 (C + S_${pair.steps}) mod 2`,
      modSup,
      `，大端 64 比特字；第 ${pair.steps + 1} 步输出不再碰撞`
    );
  } else {
    spec.append(
      `Standard FIPS 180-4 SHA-512 compression function (r = 0..${pair.steps - 1}), output (C + S_${pair.steps}) mod 2`,
      modSup,
      `, big-endian 64-bit words; outputs differ after ${pair.steps + 1} steps`
    );
  }
  headerItems.push(specLabel, spec);

  const fields = [
    [
      isChinese ? "共享链值 C（C != IV，64 字节，十六进制）" : "Shared chaining value C (C != IV, 64 bytes, hex)",
      pair.cv,
    ],
    [isChinese ? "消息 1（128 字节，十六进制）" : "Message 1 (128 bytes, hex)", pair.message1],
    [isChinese ? "消息 2（128 字节，十六进制）" : "Message 2 (128 bytes, hex)", pair.message2],
    [isChinese ? "共同压缩输出 H（64 字节，十六进制）" : "Shared compression output H (64 bytes, hex)", pair.output],
  ];
  if (pair.paddedOutput) {
    fields.push([
      isChinese
        ? `填充后 ${pair.steps} 步哈希 H_${pair.steps}(pad)（64 字节，十六进制）`
        : `Padded ${pair.steps}-step hash H_${pair.steps}(pad) (64 bytes, hex)`,
      pair.paddedOutput,
    ]);
  }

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

const sha512Page = document.querySelector("[data-sha512]");
if (sha512Page) {
  translatePage({
    pageTitle: "SHA-512 · 许愿式密码分析",
    skip: "跳到正文",
    project: "许愿式密码分析",
    navigation: "网站导航",
    results: "实证结果",
    repository: "代码仓库",
  });
  for (const pair of sha512Pairs) {
    const record = document.getElementById(`record-${pair.steps}`);
    if (!record) continue;
    record.querySelector("h2").textContent = sha512CaseName(pair);
    renderSha512Values(record.querySelector("dl"), pair);
  }
}
