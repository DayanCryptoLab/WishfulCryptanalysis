function currentResearchResults(paper, aes) {
  const paperTracks = {
    "1A-128": "dm-6-sfs",
    "1B-128": "dm-3-single",
    "1C-128": "dm-4-two",
    "2A-128": "mmo-7-sfs",
    "2B-128": "mmo-6-fixed",
  };
  const paperById = new Map(paper.map((result) => [result.id, result]));

  const currentAes = aes.map((record) => {
    const { rounds, detail, witnesses, localWitnesses } = record.project;
    const roundLabel = isChinese ? `${rounds} 轮` : `${rounds} rounds`;
    const variant = record.family === "key"
      ? `${record.variant} ${isChinese ? "密钥恢复" : "key recovery"}`
      : record.variant;
    const verificationIds = [];
    if (witnesses) verificationIds.push(isChinese ? `公开（${witnesses}）` : `Public (${witnesses})`);
    if (localWitnesses) verificationIds.push(isChinese ? `本地（${localWitnesses}）` : `Local (${localWitnesses})`);

    return {
      id: `aes-${record.id}`,
      family: "aes",
      name: variant,
      track: `${record.challenge} · ${record.label}`,
      rounds,
      overview: record.family !== "key"
        && !/^AES-(192|256)-(MMO|MP)$/.test(record.variant)
        && !(record.id === "1A-192" && rounds === 7),
      title: `${variant} · ${record.challenge} ${record.label} · ${roundLabel}`,
      instance: record.detail,
      scope: "leaderboard",
      result: detail,
      reference: verificationIds.join(" · "),
      paper: paperById.get(paperTracks[record.id]),
      detailUrl: localizedUrl(`aes.html#record-${record.id}`, siteLanguage),
    };
  });

  const ripemd = ripemdPairs.map((pair) => ({
    id: `ripemd${pair.bits}-${pair.steps}`,
    family: "ripemd",
    name: `RIPEMD-${pair.bits}`,
    track: pair.bits === 128
      ? (isChinese ? "半自由起始碰撞" : "Semi-free-start collision")
      : (isChinese ? "标准 IV 碰撞" : "Standard-IV collision"),
    rounds: pair.steps,
    title: `RIPEMD-${pair.bits} · ${ripemdCaseName(pair)}`,
    instance: isChinese ? `每条消息 ${pair.message1.length / 2} 字节` : `${pair.message1.length / 2} bytes per message`,
    scope: pair.bits === 128 ? "compression" : "hash",
    pair,
    detailUrl: localizedUrl(`ripemd${pair.bits}.html#record-${pair.steps}`, siteLanguage),
  }));

  const sha256 = (typeof sha256Pairs !== "undefined" ? sha256Pairs : []).map((pair) => ({
    id: `sha256-sfs-${pair.rounds}`,
    family: "sha2",
    name: "SHA-256",
    track: isChinese ? "半自由起始碰撞（SFS）" : "Semi-free-start collision (SFS)",
    rounds: pair.rounds,
    title: `SHA-256 · ${sha256CaseName(pair)}`,
    instance: isChinese ? "两条 64 字节不同消息共享自选 256 比特链值" : "Two distinct 64-byte messages sharing a chosen 256-bit chaining value",
    scope: "compression",
    sha256Pair: pair,
    detailUrl: localizedUrl(`sha256.html#record-${pair.rounds}`, siteLanguage),
  }));

  const sha512 = (typeof sha512Pairs !== "undefined" ? sha512Pairs : []).map((pair) => ({
    id: `sha512-sfs-${pair.steps}`,
    family: "sha2",
    name: "SHA-512",
    track: isChinese ? "半自由起始碰撞（SFS）" : "Semi-free-start collision (SFS)",
    rounds: pair.steps,
    useSteps: true,
    title: `SHA-512 · ${sha512CaseName(pair)}`,
    instance: isChinese ? "两条 128 字节不同消息共享自选 512 比特链值" : "Two distinct 128-byte messages sharing a chosen 512-bit chaining value",
    scope: "compression",
    sha512Pair: pair,
    detailUrl: localizedUrl(`sha512.html#record-${pair.steps}`, siteLanguage),
  }));

  const ascon = (typeof asconPairs !== "undefined" ? asconPairs : []).map((pair) => ({
    id: `ascon-hash256-${pair.rounds}`,
    family: "ascon",
    name: "Ascon-Hash256",
    track: isChinese ? "标准 IV 碰撞" : "Standard-IV collision",
    rounds: pair.rounds,
    title: `Ascon-Hash256 · ${asconCaseName(pair)}`,
    instance: isChinese
      ? "每条消息 48 字节（6 个速率分组后全 320 比特状态碰撞）"
      : "48 bytes per message (full 320-bit state collision after 6 rate blocks)",
    scope: "hash",
    asconPair: pair,
    detailUrl: localizedUrl(`ascon.html#record-${pair.rounds}`, siteLanguage),
  }));

  return [...paper.filter(({ family }) => family === "keccak"), ...currentAes, ...ripemd, ...sha256, ...sha512, ...ascon];
}

function initializeResearchResults(allResults) {
  const results = allResults.filter(result => result.overview !== false);
  const controls = document.getElementById("results-controls");
  const table = document.getElementById("results-table");
  const body = document.getElementById("research-result-rows");
  const count = document.getElementById("result-count");
  const evidence = document.getElementById("evidence");
  const evidenceBody = evidence.querySelector(".evidence-body");
  const pairPanel = document.getElementById("ripemd-evidence");
  const pairLink = document.getElementById("ripemd-record-link");
  const keccakNote = document.getElementById("keccak-note");
  const evidenceHeading = document.getElementById("evidence-title");
  const select = document.getElementById("evidence-select");
  const filters = [...controls.querySelectorAll("button[data-family]")];
  const title = document.getElementById("evidence-case");
  const scope = document.getElementById("evidence-scope");
  const summary = document.getElementById("evidence-summary");
  const instance = document.getElementById("evidence-instance");
  const artifact = document.getElementById("evidence-artifact");
  const referenceLabel = document.getElementById("evidence-reference-label");
  const reference = document.getElementById("evidence-reference");
  const paperRow = document.getElementById("evidence-paper-row");
  const paperLink = document.getElementById("evidence-paper");
  const timeRow = document.getElementById("evidence-time-row");
  const time = document.getElementById("evidence-time");
  const related = document.getElementById("evidence-related");
  const scopeLabels = isChinese ? {
    official: "竞赛排行榜",
    standard: "标称参数",
    extended: "扩展轮窗口",
    leaderboard: "AES 榜单",
    compression: "压缩函数",
    hash: "减步哈希",
  } : {
    official: "Contest leaderboard",
    standard: "Nominal parameters",
    extended: "Extended round window",
    leaderboard: "AES leaderboard",
    compression: "Compression function",
    hash: "Reduced-step hash",
  };
  const labels = isChinese ? {
    verification: "验证编号",
    report: "论文出处",
    leaderboardLink: "前往 AES 榜单查看此赛道",
    appendixLink: "查看论文附录 A",
  } : {
    verification: "Verification IDs",
    report: "Report reference",
    leaderboardLink: "Open this track on the AES leaderboard",
    appendixLink: "Open Appendix A in the paper",
  };

  function countLabel(count, steps) {
    if (isChinese) return `${count} ${steps ? "步" : "轮"}`;
    return `${count} ${steps ? "steps" : "rounds"}`;
  }

  function appendCost(element, text) {
    const parts = text.split(/2\^(\d+(?:\.\d+)?)/);
    element.append(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
      const sup = document.createElement("sup");
      sup.textContent = parts[i];
      element.append("2", sup, parts[i + 1]);
    }
  }

  function citation(source) {
    const link = document.createElement("a");
    link.className = "result-citation";
    link.href = source.url;
    link.title = source.title;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const venue = document.createElement("span");
    venue.textContent = source.venue;
    link.append(source.author, " ", venue);
    return link;
  }

  function metricCell(label, count, steps, cost, note) {
    const cell = document.createElement("td");
    cell.className = "result-metric";
    cell.dataset.label = label;
    if (!count) {
      cell.textContent = note || "—";
      return cell;
    }
    const amount = document.createElement("strong");
    amount.textContent = countLabel(count, steps);
    cell.append(amount);
    if (cost) {
      const metric = document.createElement("span");
      metric.className = "cost";
      appendCost(metric, cost);
      cell.append(metric);
    }
    if (note) {
      const detail = document.createElement("small");
      detail.textContent = note;
      cell.append(detail);
    }
    return cell;
  }

  function uploadCell(result) {
    const cell = document.createElement("td");
    cell.className = "result-upload";
    cell.dataset.label = isChinese ? "GitHub 上传（UTC）" : "GitHub upload (UTC)";
    const upload = resultUploads[result.id];
    if (!upload || upload.rounds !== result.rounds) {
      cell.textContent = "—";
      return cell;
    }

    const link = document.createElement("a");
    link.href = `https://github.com/DayanCryptoLab/WishfulCryptanalysis/commit/${upload.sha}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = isChinese ? "在 GitHub 查看首次上传的提交" : "View the first upload on GitHub";
    const timestamp = document.createElement("time");
    timestamp.dateTime = upload.timestamp;
    const clock = document.createElement("span");
    clock.textContent = upload.timestamp.slice(11, 19);
    timestamp.append(upload.timestamp.slice(0, 10), " ", clock);
    link.append(timestamp);
    cell.append(link);
    return cell;
  }

  function makeRow(result, link) {
    const history = resultHistory[result.id] ?? {};
    const { prior } = history;
    const steps = Boolean(result.pair || result.useSteps);
    const row = document.createElement("tr");
    row.dataset.resultId = result.id;
    const heading = document.createElement("th");
    heading.scope = "row";
    const track = document.createElement("span");
    track.className = "result-track";
    track.textContent = history.track ?? result.track ?? "";
    link.textContent = history.name ?? result.name ?? result.title;
    link.setAttribute("aria-label", result.title);
    link.append(track);
    heading.append(link);

    const cost = result.pair ? result.pair.workLog2.map(n => `2^${n}`).join("–") : history.cost;
    const ours = metricCell(isChinese ? "本组实测" : "Our result", result.rounds, steps, cost, history.note);
    const previous = metricCell(isChinese ? "此前纪录" : "Prior record",
      prior?.rounds, steps, prior?.cost, prior?.note ?? history.missing);
    const source = document.createElement("td");
    source.className = "result-source";
    source.append(prior ? citation(prior.source) : "—");
    row.append(heading, uploadCell(result), ours, previous, source);
    return row;
  }

  let selected;
  const rows = results.map((result) => {
    const link = document.createElement("a");
    link.href = (result.pair || result.sha256Pair || result.sha512Pair || result.asconPair) ? result.detailUrl : "#evidence";
    link.className = "result-link";
    const row = makeRow(result, link);
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showEvidence(result);
      evidence.scrollIntoView({ block: "start" });
      evidenceHeading.focus({ preventScroll: true });
    });
    return { result, row, link };
  });

  function showResearchDetails(result) {
    title.textContent = result.title;
    scope.textContent = scopeLabels[result.scope];
    scope.dataset.scope = result.scope;
    summary.textContent = result.result;
    instance.textContent = result.instance;
    reference.textContent = result.reference;
    if (result.detailUrl) {
      referenceLabel.textContent = labels.verification;
      artifact.href = result.detailUrl;
      artifact.textContent = labels.leaderboardLink;
      artifact.removeAttribute("hreflang");
    } else {
      referenceLabel.textContent = labels.report;
      artifact.href = "assets/wishful-cryptanalysis-en.pdf#page=21";
      artifact.textContent = labels.appendixLink;
      artifact.hreflang = "en";
    }
    paperRow.hidden = !result.paper;
    if (result.paper) {
      const { rounds, reference } = result.paper;
      paperLink.textContent = isChinese ? `${reference}（${rounds} 轮）` : `${reference} (${rounds} rounds)`;
    }
    timeRow.hidden = !result.timing;
    time.textContent = result.timing ?? "";
  }

  function showRelatedWork(result) {
    const work = resultHistory[result.id]?.related;
    related.hidden = !work;
    related.replaceChildren();
    if (!work) return;
    if (work.note) related.append(work.note, " · ");
    related.append(countLabel(work.rounds, Boolean(result.pair || result.useSteps)), " · ");
    appendCost(related, work.cost);
    related.append(" · ", citation(work.source));
  }

  function showEvidence(result) {
    selected = result;
    select.value = result.id;
    showRelatedWork(result);
    const hasPairPanel = Boolean(result.pair || result.sha256Pair || result.sha512Pair || result.asconPair);
    evidenceBody.hidden = hasPairPanel;
    pairPanel.hidden = !hasPairPanel;
    if (result.pair) {
      pairLink.href = result.detailUrl;
      pairLink.textContent = result.title;
      renderRipemdValues(pairPanel.querySelector("dl"), result.pair);
    } else if (result.sha256Pair) {
      pairLink.href = result.detailUrl;
      pairLink.textContent = result.title;
      renderSha256Values(pairPanel.querySelector("dl"), result.sha256Pair);
    } else if (result.sha512Pair) {
      pairLink.href = result.detailUrl;
      pairLink.textContent = result.title;
      renderSha512Values(pairPanel.querySelector("dl"), result.sha512Pair);
    } else if (result.asconPair) {
      pairLink.href = result.detailUrl;
      pairLink.textContent = result.title;
      renderAsconValues(pairPanel.querySelector("dl"), result.asconPair);
    } else {
      showResearchDetails(result);
    }

    for (const entry of rows) {
      const current = entry.result === result;
      entry.row.classList.toggle("is-selected", current);
      if (current) entry.link.setAttribute("aria-current", "true");
      else entry.link.removeAttribute("aria-current");
    }
  }

  function filterResults(family) {
    keccakNote.hidden = family !== "all" && family !== "keccak";
    const visible = rows.filter(({ row, result }) => {
      row.hidden = family !== "all" && result.family !== family;
      return !row.hidden;
    });
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.family === family));
    }
    count.textContent = isChinese
      ? `显示 ${visible.length} 项，共 ${allResults.length} 项结果`
      : `${visible.length} of ${allResults.length} results`;

    select.replaceChildren(...visible.map(({ result }) => new Option(result.title, result.id)));
    evidence.hidden = visible.length === 0;
    const nextResult = visible.find(({ result }) => result === selected) ?? visible[0];
    if (nextResult) showEvidence(nextResult.result);
  }

  select.addEventListener("change", () => {
    const result = results.find(({ id }) => id === select.value);
    if (result) showEvidence(result);
  });
  for (const button of filters) {
    button.addEventListener("click", () => {
      const family = button.dataset.family;
      const url = new URL(location.href);
      if (family === "all") url.searchParams.delete("family");
      else url.searchParams.set("family", family);
      history.replaceState(null, "", url);
      updateLanguageLinks();
      filterResults(family);
    });
  }

  body.replaceChildren(...rows.map(({ row }) => row));
  document.getElementById("practical-total").textContent = allResults.length;
  for (const family of ["keccak", "aes", "ripemd", "sha2", "ascon"]) {
    document.getElementById(`${family}-total`).textContent = allResults.filter(result => result.family === family).length;
  }
  const url = new URL(location.href);
  const requestedFamily = url.searchParams.get("family");
  let initialFamily = requestedFamily;
  if (["ripemd128", "ripemd160"].includes(requestedFamily)) initialFamily = "ripemd";
  else if (["sha256", "sha-256", "sha512", "sha-512", "sha-2"].includes(requestedFamily)) initialFamily = "sha2";
  else if (["ascon-hash", "ascon-hash256"].includes(requestedFamily)) initialFamily = "ascon";
  const supported = filters.some((button) => button.dataset.family === initialFamily);
  if (requestedFamily !== null && !supported) {
    url.searchParams.delete("family");
    history.replaceState(null, "", url);
    updateLanguageLinks();
  }
  filterResults(supported ? initialFamily : "all");
  controls.hidden = false;
  table.hidden = false;
}

if (typeof paperResults !== "undefined" && typeof leaderboardRecords !== "undefined") {
  initializeResearchResults(currentResearchResults(paperResults, leaderboardRecords));
}
