// Bibliographic metadata for the homepage. A preprint or a contest entry has
// its own venue label, even if the authors also have conference publications.
const resultHistory = (() => {
  const tr = (en, zh) => isChinese ? zh : en;
  const others = tr(" et al.", " 等");
  const qiao = {
    author: "Qiao" + others, venue: "EUROCRYPT 2017",
    title: "New Collision Attacks on Round-Reduced Keccak",
    url: "https://eprint.iacr.org/2017/128",
  };
  const tu = {
    author: "Tu" + others, venue: "ePrint 2026/2107",
    title: "Enhancing SAT Solving to Find (Near) Collisions in 6-Round SHA-3 Variants",
    url: "https://eprint.iacr.org/2026/2107",
  };
  const song = {
    author: "Song" + others, venue: "CRYPTO 2017",
    title: "Non-Full Sbox Linearization: Applications to Collision Attacks on Round-Reduced Keccak",
    url: "https://doi.org/10.1007/978-3-319-63715-0_15",
  };
  const westfeld = {
    author: "Westfeld", venue: "Crunchy Contest 2023",
    title: "Keccak Crunchy Contest · 200-bit width, two-round collision",
    url: "https://keccak.team/crunchy_mails/coll-r2-w200-20230104.txt",
  };
  const lin = {
    author: "Lin" + others, venue: "Des. Codes Cryptogr. 2025",
    title: "Internal differential structure: preimage attacks on up to 5-round Keccak",
    url: "https://doi.org/10.1007/s10623-025-01655-3",
  };
  const qin = {
    author: "Qin" + others, venue: "CRYPTO 2025",
    title: "Guess-and-Determine Rebound: Applications to Key Collisions on AES",
    url: "https://doi.org/10.1007/978-3-032-01901-1_5",
  };
  const taiyama = {
    author: "Taiyama" + others, venue: "ASIACRYPT 2024",
    title: "Key Collisions on AES and Its Applications",
    url: "https://eprint.iacr.org/2024/1508",
  };
  const kolbl = {
    author: "Kölbl", venue: "ePrint 2026/3009",
    title: "Practical Fixed-Plaintext Key Collisions on Reduced-Round AES",
    url: "https://eprint.iacr.org/2026/3009",
  };
  const dong = {
    author: "Dong" + others, venue: "CRYPTO 2022",
    title: "Triangulating Rebound Attack on AES-like Hashing",
    url: "https://eprint.iacr.org/2022/731",
  };
  const alda = {
    author: "Aldà" + others, venue: "LNEE 358 · 2016",
    title: "Implementation and Improvement of the Partial Sum Attack on 6-Round AES",
    url: "https://eprint.iacr.org/2014/216",
  };
  const lowData = {
    author: "Kölbl", venue: "ePrint 2026/1865",
    title: "Polytopic Sieving: Practical Low-Data Key-Recovery Attacks on Reduced-Round AES",
    url: "https://eprint.iacr.org/2026/1865",
  };
  const landelle = {
    author: "Landelle & Peyrin", venue: "EUROCRYPT 2013",
    title: "Cryptanalysis of Full RIPEMD-128",
    url: "https://doi.org/10.1007/978-3-642-38348-9_14",
  };
  const lu42 = {
    author: "Lu" + others, venue: "ePrint 2026/1744",
    title: "Improved Collision Attack on RIPEMD-160",
    url: "https://eprint.iacr.org/2026/1744",
  };
  const lu45 = {
    author: "Lu" + others, venue: "ePrint 2026/3312",
    title: "Practical Collision Attack on 45-step RIPEMD-160",
    url: "https://eprint.iacr.org/2026/3312",
  };
  const zhao = {
    author: "Zhao" + others, venue: "ePrint 2026/3415",
    title: "The First Practical Semi-Free-Start Collision on 43-Step SHA-256",
    url: "https://eprint.iacr.org/2026/3415",
  };
  const benisek = {
    author: "Benisek", venue: "arXiv:2612.35824",
    title: "A Semi-Free-Start Collision for 42-Round SHA-256",
    url: "https://arxiv.org/abs/2612.35824",
  };
  const dobraunig = {
    author: "Dobraunig" + others, venue: "ASIACRYPT 2015",
    title: "Analysis of SHA-512/224 and SHA-512/256",
    url: "https://eprint.iacr.org/2016/374",
  };
  const eichlseder = {
    author: "Eichlseder" + others, venue: "FSE 2014",
    title: "Branching Heuristics in Differential Collision Search with Applications to SHA-512",
    url: "https://eprint.iacr.org/2014/302",
  };
  const yu2023 = {
    author: "Yu" + others, venue: "SAC 2023",
    title: "A Closer Look at the S-box: Deeper Analysis of Round-Reduced ASCON-HASH",
    url: "https://eprint.iacr.org/2023/865",
  };

  const prior = (rounds, cost, source, note = "") => ({ rounds, cost, source, note });
  const qiao800 = prior(5, tr("2^35 search", "搜索量 2^35"), qiao, tr("Unequal lengths", "消息不等长"));
  // Compare against public availability, not the manuscript submission date.
  const simultaneous = tr("Contemporaneous work · 2026-11-26 · zero IV", "同期工作 · 2026-11-26 · 全零 IV");
  const mmo = prior(6, "2^24", dong);
  const hash42 = prior(42, "2^47.4", lu42);
  const hash45 = prior(45, tr("Cost unreported", "复杂度未报告"), lu45);
  const sameDay = { ...hash45, note: tr("Published the same day · 2026-12-13", "同日公开 · 2026-12-13") };
  const windowNote = tr("No matching window", "无同窗口对照");
  // A 'by' date is an upper bound from verification or archiving. All dates
  // use Pacific time. Costs apply only to the displayed round/step count.
  return {
    "k800-6": {
      name: "Keccak-800", track: tr("Contest collision", "竞赛碰撞"),
      date: "2026-11-12", cost: "2^49.46", prior: qiao800,
    },
    "k800-5": {
      name: "Keccak-800", track: tr("Equal-length collision", "等长碰撞"),
      date: "2026-11-11", cost: tr("30.29 s · 1 block", "30.29 秒 · 单分组"), prior: qiao800,
    },
    "k1600-6": {
      name: "Keccak-1600", track: tr("Equal-length collision", "等长碰撞"),
      date: "2026-11-15", cost: "2^38.52",
      prior: prior(6, "0.75 GPU·h", tu, tr("160-bit digest", "160 比特摘要")),
      related: prior(6, tr("2^50 evaluations of 4.5 rounds", "2^50 次 4.5 轮运算"), song, tr("First contest solution", "竞赛首解")),
    },
    "k1600-5": {
      name: "Keccak-1600", track: tr("Single-block collision", "单分组碰撞"),
      date: "2026-11-14", cost: tr("0.899 ms", "0.899 毫秒"),
      prior: prior(5, tr("2^40 search", "搜索量 2^40"), qiao, tr("Unequal lengths", "消息不等长")),
    },
    "k200-2-collision": {
      name: "Keccak-200", track: tr("Full-state collision · start 9", "全状态碰撞 · 起始轮 9"),
      date: "2026-11-10", cost: tr("10.37 min", "10.37 分钟"),
      prior: prior(2, tr("Cost unreported", "复杂度未报告"), westfeld, tr("Contest · start 3", "竞赛 · 起始轮 3")),
    },
    "k200-2-preimage": {
      name: "Keccak-200", track: tr("Preimage · start 3", "原像 · 起始轮 3"),
      date: "2026-11-15", by: true, cost: tr("477 bits", "477 比特"),
      prior: prior(2, "2^49.0", lin, tr("517 bits", "517 比特")),
    },
    "k200-3-preimage": {
      name: "Keccak-200", track: tr("Preimage · extended window", "原像 · 扩展窗口"),
      date: "2026-11-16", cost: tr("2 h 37 min", "2 小时 37 分钟"), missing: windowNote,
    },
    "k1600-5-preimage": {
      name: "Keccak-1600", track: tr("Preimage · extended window", "原像 · 扩展窗口"),
      date: "2026-11-19", cost: "2^47.56", missing: windowNote,
    },
    "aes-1A-128": {
      date: "2026-11-19", cost: "2^36",
      prior: prior(3, "2^35", qin, tr("Published zero-IV pair", "已公开的全零 IV 样例")),
    },
    "aes-1A-192": {
      date: "2026-12-16", by: true, cost: "2^21.79",
      prior: prior(7, tr("A few minutes", "数分钟"), qin),
    },
    "aes-1A-256": { cost: tr("6 min 31.9 s", "6 分 31.9 秒"), prior: prior(9, "2^30", taiyama) },
    "aes-1B-128": {
      date: "2026-11-26", cost: "2^37.4",
      prior: prior(3, "2^35", qin), related: prior(4, "2^43.7", kolbl, simultaneous),
    },
    "aes-1B-192": {
      date: "2026-12-18", by: true, cost: "2^39.19",
      prior: prior(6, "2^48.4", kolbl, tr("Zero IV only", "仅全零 IV")),
      related: prior(5, "2^21", qin, tr("Earlier fixed-IV result", "早期固定 IV 结果")),
    },
    "aes-1B-256": {
      cost: tr("658.88–735.18 s", "658.88–735.18 秒"),
      prior: prior(7, "2^38.3", kolbl, tr("Zero IV only", "仅全零 IV")),
      related: prior(6, "2^21", qin, tr("Earlier fixed-IV result", "早期固定 IV 结果")),
    },
    "aes-1C-128": { date: "2026-11-18", cost: "2^36.5" },
    "aes-1C-192": { cost: tr("140.23–331.83 s", "140.23–331.83 秒") },
    "aes-1C-256": { date: "2026-12-13", cost: tr("8.1–20.3 min", "8.1–20.3 分钟") },
    "aes-1D-128": { date: "2026-12-15", cost: "2^43.01" },
    "aes-1D-192": { date: "2026-12-15", by: true, cost: "2^34.48" },
    "aes-1D-256": { date: "2026-12-07", by: true, cost: "2^48" },
    "aes-2A-128": { date: "2026-11-18", cost: "2^31.97", prior: mmo },
    "aes-2B-128": { date: "2026-11-19", by: true, cost: "2^48" },
    "aes-2C-128": { date: "2026-11-23", by: true, cost: tr("Cost unreported", "复杂度未报告") },
    "aes-3A-128": {
      date: "2026-11-25", cost: tr("2^33 queries", "2^33 次查询"), note: tr("300–301 s", "300–301 秒"),
      prior: prior(6, tr("2^33 queries", "2^33 次查询"), alda, tr("12.1 days on average", "平均 12.1 天")),
    },
    "aes-3B-128": {
      date: "2026-11-28", by: true, cost: "2^32", note: tr("5–6 queries", "5–6 次查询"),
      prior: prior(4, "2^34", lowData, tr("4 queries", "4 次查询")),
    },
    "aes-4A-sfs-128": { date: "2026-11-25", by: true, cost: "2^31.97", prior: mmo },
    "aes-4A-fs-128": { date: "2026-11-26", by: true, cost: "2^36" },
    "aes-4B-128": { date: "2026-11-26", cost: "2^48" },
    "aes-4C-128": { date: "2026-11-26", cost: "2^48" },
    "ripemd128-64": {
      date: "2026-12-06", by: true,
      prior: prior(64, "2^61.57", landelle, tr("Theoretical", "理论估算")),
    },
    "ripemd160-50": { date: "2026-12-15", prior: hash45 },
    "ripemd160-48": { date: "2026-12-13", prior: hash42, related: sameDay },
    "ripemd160-47": { date: "2026-12-13", prior: hash42, related: sameDay },
    "sha256-sfs-45": {
      date: "2026-12-24",
      prior: prior(43, "", zhao),
      related: prior(42, tr("335.8 s", "335.8 秒"), benisek, tr("Earlier record · 1 × RTX 3070", "更早纪录 · 单卡 RTX 3070")),
    },
    "sha256-sfs-44": {
      date: "2026-12-24", cost: "≈2^36",
      prior: prior(43, "", zhao),
      related: prior(42, tr("335.8 s", "335.8 秒"), benisek, tr("Earlier record · 1 × RTX 3070", "更早纪录 · 单卡 RTX 3070")),
    },
    "sha512-sfs-44": {
      date: "2026-12-25",
      prior: prior(39, "", dobraunig),
      related: prior(38, "2^40.5", eichlseder, tr("Earlier record", "更早纪录")),
    },
    "sha512-sfs-43": {
      date: "2026-12-24",
      prior: prior(39, "", dobraunig),
      related: prior(38, "2^40.5", eichlseder, tr("Earlier record", "更早纪录")),
    },
    "sha512-sfs-42": {
      date: "2026-12-24",
      prior: prior(39, "", dobraunig),
      related: prior(38, "2^40.5", eichlseder, tr("Earlier record", "更早纪录")),
    },
    "sha512-sfs-41": {
      date: "2026-12-24",
      prior: prior(39, "", dobraunig),
      related: prior(38, "2^40.5", eichlseder, tr("Earlier record", "更早纪录")),
    },
    "ascon-hash256-2": {
      date: "2026-12-23", note: tr("Full 320-bit state", "全 320 比特状态"),
      prior: prior(2, "2^62.6", yu2023, tr("Theoretical · Ascon-Hash", "理论估算 · Ascon-Hash")),
    },
  };
})();

// First main-branch activity containing each result in DayanCryptoLab/WishfulCryptanalysis.
// Use the repository activity API timestamp, including branch creation for imported results.
// Keep the round count so that a later record on the same track cannot inherit an older date.
const resultUploads = (() => {
  const uploads = {};
  function record(timestamp, sha, counts) {
    for (const [id, rounds] of Object.entries(counts)) {
      uploads[id] = { timestamp, sha, rounds };
    }
  }

  record("2026-11-20T10:51:51Z", "8965d73e5f4b07d230ad568adaa4832d39c1a602", {
    "k800-6": 6, "k800-5": 5, "k1600-6": 6, "k1600-5": 5,
    "k200-2-collision": 2, "k200-2-preimage": 2, "k200-3-preimage": 3, "aes-1C-128": 4,
    "aes-2A-128": 7, "aes-2B-128": 6,
  });
  record("2026-11-20T16:03:04Z", "2985419aee4387899a083cce49497d348fdff86c", {
    "k1600-5-preimage": 5, "aes-1A-128": 6,
  });
  record("2026-11-28T17:31:21Z", "4057a7be684765178efb52ca8b7bccbca32d4b86", {
    "aes-1B-128": 4, "aes-2C-128": 6,
    "aes-4A-sfs-128": 7, "aes-4A-fs-128": 7, "aes-4B-128": 6, "aes-4C-128": 6,
  });
  record("2026-12-06T11:50:06Z", "989ea130bbd83d95d2eb3d6b5c7f40f100240de2", {
    "ripemd128-64": 64,
  });
  record("2026-12-08T15:32:46Z", "9e4cdfdf4ebc0fc9452013c097d39212db7f5d6f", {
    "aes-1D-256": 13,
  });
  record("2026-12-16T03:06:04Z", "e6edce60a9bfc21ddafa4bcd8bd9d3555fcec2c0", {
    "aes-1C-256": 11, "aes-1D-128": 7, "ripemd160-50": 50,
    "ripemd160-48": 48, "ripemd160-47": 47,
  });
  record("2026-12-18T09:47:02Z", "9123760e633bda8280052a3e30afad8ddbf09307", {
    "aes-1A-192": 8, "aes-1B-192": 6, "aes-1D-192": 10,
  });
  record("2026-12-19T05:42:04Z", "9e7c6e45b1798c32cce5f7ea5de693bb151f599c", {
    "aes-1A-256": 12, "aes-1B-256": 8, "aes-1C-192": 8,
  });
  record("2026-12-23T08:38:47Z", "2d8a0d37c1a48862a1edbc59632de1764975c399", {
    "ascon-hash256-2": 2,
  });
  record("2026-12-24T09:03:02Z", "e82755ca6e66ad2a52c281ea17c63791865bd8b6", {
    "sha256-sfs-44": 44,
  });
  record("2026-12-24T14:09:38Z", "dc46a138d3804d8cbcf11c53b7e3a75691eda4a5", {
    "sha256-sfs-45": 45,
  });
  record("2026-12-24T14:36:44Z", "4fc7b76400b3b0c801ca72c9076ecbbe1376839c", {
    "sha512-sfs-41": 41,
  });
  record("2026-12-25T00:38:01Z", "9b6e9c286da8aa72e78e94b72a4616bb9c6b56f5", {
    "sha512-sfs-42": 42,
  });
  record("2026-12-25T04:04:15Z", "f5930394905f1824f02c7c5fbd3a9f23e5c35838", {
    "sha512-sfs-43": 43,
  });
  record("2026-12-26T02:47:46Z", "f436e3bbc56770028f791559f8e5da71d54ec06f", {
    "sha512-sfs-44": 44,
  });
  return uploads;
})();
