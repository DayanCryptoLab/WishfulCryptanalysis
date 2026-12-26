**[Project website](https://dayancryptolab.github.io/WishfulCryptanalysis/)**

# WishfulCryptanalysis

**Dayan (大衍) Cryptography Lab, Tsinghua University**

Practical results for AES, Keccak, RIPEMD, SHA-2, SM3, and Ascon.

[Website source](docs/) · [Tianwen Agent](#tianwen-agent) · [AES challenges](#aes-challenges) · [Keccak leaderboard](#keccak-challenges) · [RIPEMD collisions](#ripemd-collisions) · [SHA-256 collisions](#sha-256-collisions) · [SHA-512 collisions](#sha-512-collisions) · [SM3 collisions](#sm3-collisions) · [Ascon collisions](#ascon-collisions) · [Verify the results](#verify-the-results) · [Citation](#citation)

Open `docs/index.html` from a local checkout to preview the research site. The interactive AES leaderboard is at `docs/aes.html`.

The original project materials may be used, modified, and redistributed for noncommercial purposes under the [project license](LICENSE). Commercial use requires prior written permission. Third-party materials retain their original terms.

> **Highlights**
>
> AES-128-MMO reaches **7 rounds** for semi-free-start collisions and **6 rounds** for a fixed-IV collision. Keccak with an 800-bit state reaches **6 rounds** on the official collision leaderboard. The 200-bit Keccak contest preimage is **477 bits** long, down from the published 517-bit solution.
>
> The [SHA-256](#sha-256-collisions) and [SHA-512](#sha-512-collisions) results include **45-round** and **44-step** semi-free-start collisions in the compression functions, respectively. The [SM3 results](#sm3-collisions) include a **29-round** semi-free-start collision in the compression function. The [Ascon results](#ascon-collisions) include a **2-round** standard-IV collision for Ascon-Hash256.

## Tianwen Agent

Tianwen Agent v1.0.0 is available under its noncommercial license. The source release includes a local Web Console and three synthetic cryptography examples. The quickstart uses GLM with your own API key.

[Source and quickstart](tianwen-agent/README.md) · [Framework overview](agent-framework/README.md) · [Agent license](tianwen-agent/LICENSE)

## AES challenges

The AES variants retain the standard key schedule and 128-bit block size. The last retained round omits MixColumns. For **semi-free-start** (SFS), both inputs share a freely chosen IV. For **fixed IV**, the challenge specifies the IV ahead of time. The bundled tests use the all-zero IV (`ZERO-IV`) and a challenge-specific public IV (`AES-CRUNCHY-v1`).

The tables summarize the [AES leaderboard](https://dayancryptolab.github.io/WishfulCryptanalysis/aes.html#leaderboard). Times come from the reported runs. Numbers such as `#103` identify local archive entries. The public verifier covers only the bundled AES-128 cases. A dash means no comparable prior result is listed.

### Davies–Meyer collisions

The message block serves as the AES key. The two-block challenge requires distinct first-block chaining values before they converge.

| Challenge | Instance | Previous practical result | Project result |
| :--- | :--- | :--- | :--- |
| **1A · SFS** | AES-128-DM | **3 rounds**, a zero-IV pair also meets the SFS condition. [Qin, Bi & Dong, CRYPTO 2025][qbd-zero] | **6 rounds**, 308 s on a laptop (`1A-5`). The 5-round run took 0.625 s (`1A-3`) |
| **1A · SFS** | AES-192-DM | **7 rounds**, minutes on one CPU core. [Qin, Bi & Dong, CRYPTO 2025][qbd-experiments] | **8 rounds**, three collision pairs on one machine in 28.50, 36.96 and 52.18 s (`#100`) |
| **1A · SFS** | AES-256-DM | **9 rounds**, published pair found in 12 h. [Taiyama et al., ASIACRYPT 2024][taiyama] | **12 rounds**, 6 min 31.9 s (`#107`) |
| **1B · One block, fixed IV** | AES-128-DM | **3 rounds**, zero IV, published pairs. [Qin, Bi & Dong, CRYPTO 2025][qbd-zero] | **4 rounds**, `ZERO-IV` (`1B-3a`) and `AES-CRUNCHY-v1` (`1B-3b`). Times unreported. The 3-round runs took 0.64 ms (`1B-2`) and 2.65 ms (`1B-3`), respectively. |
| **1B · One block, fixed IV** | AES-192-DM | **6 rounds**, zero IV only. [Kölbl, ePrint 2026/3009](https://eprint.iacr.org/2026/3009) | **6 rounds**, one pair each for `AES-CRUNCHY-v1` (`#101`) and `ZERO-IV` (`#102`). Total runtimes were not reported |
| **1B · One block, fixed IV** | AES-256-DM | **7 rounds**, zero IV only. [Kölbl, ePrint 2026/3009](https://eprint.iacr.org/2026/3009) | **8 rounds**, `ZERO-IV` (`#108`) and `AES-CRUNCHY-v1` (`#109`) |
| **1C · Two blocks, fixed IV** | AES-128-DM | — | **4 rounds**, 589.784 s (`ZERO-IV`, `1C-1`) and 157.012 s (`AES-CRUNCHY-v1`, `1C-2`) |
| **1C · Two blocks, fixed IV** | AES-192-DM | — | **8 rounds**, both fixed IVs (`#105`, `#106`). The 7-round cases are `#103` and `#104`. |
| **1C · Two blocks, fixed IV** | AES-256-DM | — | **11 rounds**, both fixed IVs (`1C-17`, `1C-18`) |
| **1D · Free-start** | AES-128-DM | — | **7 rounds**, `1D-4` |
| **1D · Free-start** | AES-192-DM | — | **10 rounds**, `#99` |
| **1D · Free-start** | AES-256-DM | — | **13 rounds**, `1D-2` |

For AES-192-DM, the reported cost per collision is about 2<sup>21.79</sup> eight-round AES-192 evaluations for SFS and 2<sup>39.19</sup> six-round evaluations for the single-block fixed-IV case.

The bundled two-round `ZERO-IV` baseline (`1B-1`) is the example in Taiyama et al.'s 2026 Table 12. [IACR Communications in Cryptology][taiyama-vector]

### Matyas–Meyer–Oseas collisions

The chaining value serves as the AES key. The fixed-IV challenge accepts equal-length inputs of one or two blocks.

| Challenge | Instance | Previous practical result | Project result |
| :--- | :--- | :--- | :--- |
| **2A · SFS** | AES-128-MMO | **6 rounds**, concrete collision pair. [Dong, Guo, Li & Pham, CRYPTO 2022][dglp] | **7 rounds**, 9.172 s (`2A-2`). The 6-round run took 1.55 s (`2A-1`) |
| **2B · Fixed IV** | AES-128-MMO | — | **6 rounds**, 99.62 s for `AES-CRUNCHY-v1` (`2B-4`) and 6,721.96 s for `ZERO-IV` (`2B-5`), both for the winning task. The 5-round runs took 0.052 s (`2B-2`) and 23.518 s (`2B-3`). |
| **2C · Multiblock, fixed IV** | AES-128-MMO | — | **6 rounds**, both fixed IVs (`2C-6r`). No separate two-block timing was reported. |

### Miyaguchi–Preneel collisions

| Challenge | Instance | Project result | Case IDs |
| :--- | :--- | :--- | :--- |
| **4A · SFS** | AES-128-MP | **7 rounds** | `4A-2` |
| **4A · FS** | AES-128-MP | **7 rounds** | `4A-6` |
| **4B · One block, fixed IV** | AES-128-MP | **6 rounds**, both fixed IVs | `4B-7`, `4B-8` |
| **4C · Multiblock, fixed IV** | AES-128-MP | **6 rounds**, both fixed IVs | `4C-7`, `4C-8` |

### December AES-256-DM collisions

These single-block cases cover semi-free-start (SFS), fixed-IV and free-start (FS) collisions.

| Local case ID | Construction | Rounds | Condition | Reported time |
|---------------|--------------|-------:|-----------|---------------|
| `1A-15` | AES-256-DM | 10 | SFS, freely chosen IV | 0.0344 s (winning RTX 5090 kernel) |
| `1A-16` | AES-256-DM | 11 | SFS, freely chosen IV | 36.25 s (wall clock across 7 GPUs), 13.30 s (winning RTX 5080 task) |
| `#107` | AES-256-DM | 12 | SFS, shared IV | 6 min 31.9 s |
| `1B-8` | AES-256-DM | 7 | `AES-CRUNCHY-v1` | 58.14 s |
| `1B-9` | AES-256-DM | 7 | `ZERO-IV` | 257.66 s |
| `#108` | AES-256-DM | 8 | `ZERO-IV` | 658.88 s |
| `#109` | AES-256-DM | 8 | `AES-CRUNCHY-v1` | 735.18 s |
| `1D-1` | AES-256-DM | 12 | FS control | 30.734 s (wall clock), 1.06 s (winning RTX 5090 task) |
| `1D-2` | AES-256-DM | 13 | FS control | 18.26 min (online wall clock), 30.6003 s (winning kernel) |

### Two-block fixed-IV and single-block free-start collisions

The two-block cases use a fixed IV. The single-block free-start cases use distinct initial chaining values and messages.

| Local ID / archive | Construction | Rounds | Conditions | Measured time |
| :--- | :--- | ---: | :--- | :--- |
| `1C-15` / `#90` | AES-192-DM | 6 | Two blocks, `ZERO-IV` | Block 1 took 1,163.1 s and block 2 took 326.45 s |
| `1C-16` / `#91` | AES-192-DM | 6 | Two blocks, `AES-CRUNCHY-v1` | Block 1 took 539.6 s and block 2 took 360.45 s |
| `#103` | AES-192-DM | 7 | Two blocks, `ZERO-IV`, about 18 CPU cores | 87.92 s |
| `#104` | AES-192-DM | 7 | Two blocks, `AES-CRUNCHY-v1`, about 18 CPU cores | 26.61 s |
| `#105` | AES-192-DM | 8 | Two blocks, `ZERO-IV`, about 18 CPU cores | 331.83 s |
| `#106` | AES-192-DM | 8 | Two blocks, `AES-CRUNCHY-v1`, about 18 CPU cores | 140.23 s |
| `1C-17` / `#92` | AES-256-DM | 11 | Two blocks, `ZERO-IV` | About 8.1 min total (451.56 s + 34.02 s) |
| `1C-18` / `#93` | AES-256-DM | 11 | Two blocks, `AES-CRUNCHY-v1` | About 20.3 min total (1,213.35 s + 4.29 s) |
| `1D-3` / `#94` | AES-128-DM | 6 | FS, one CPU core | 92.44 μs per fresh run on average, 0.954 μs per collision amortized |
| `1D-4` / `#95` | AES-128-DM | 7 | FS, 728 CPU cores across 13 nodes | 9,485.5 s of elapsed search time |
| `1D-5` / `#96` | AES-192-DM | 7 | FS, one CPU core | 0.439 μs from a cold start, 0.367 μs per collision amortized |
| `1D-6` / `#97` | AES-192-DM | 8 | FS, 1 or 12 CPU cores | About 19.2 ms per collision on one core or 1.97 ms on 12 cores |
| `1D-7` / `#98` | AES-192-DM | 9 | FS, about 1,800 CPU cores | 17 min 44 s of search time |
| `#99` | AES-192-DM | 10 | Single-block FS, about 18 CPU cores | 6 min 17 s |

Based on benchmark timings, the estimated time complexity is 2<sup>16.90</sup> eight-round AES-192 evaluations for `1D-6` and 2<sup>42.60</sup> nine-round AES-192 evaluations for `1D-7`. For `#99`, the measured time on 18 cores corresponds to approximately 2<sup>34.48</sup> ten-round AES-192 evaluations.

The pairs in `1D-3` and `1D-4` also satisfy the AES-128-MMO free-start conditions. Each pair counts once.

## Keccak challenges

State width is `b`, capacity is 160 bits, rate is `r = b − 160`, and `start` is the zero-based index of the first round. The official contest uses a 160-bit collision digest and an 80-bit preimage target. [Keccak Team rules and results][keccak]

### Collision leaderboard

| Width / rate (bits) | Previous official practical result | Verified here |
| :--- | :--- | :--- |
| **200 / 40** | **2 rounds**, Andreas Westfeld (2023). [Submission][k-c200] | **2 rounds**, starts 3 and 9. The start-9 pair matches all 200 state bits |
| **400 / 240** | **5 rounds**, Stefan Kölbl (2026). [Submission][k-c400] | — |
| **800 / 640** | **5 rounds**, Qiao, Song, Liu & Guo (2016). [Submission][k-c800] | **6 rounds**, start 14, two 638-bit messages. About 16 h on 1,000 CPU cores. [Official submission, November 2026][k-here800] |
| **1600 / 1440** | **6 rounds**, Song, Liao & Guo (2017), start 0. [Submission][k-c1600] | **6 rounds**, starts 0 and 18, two 1,438-bit messages in each pair. The runs took 104.626 s and 146.579 s, respectively |

<details>
<summary>Collision fixtures and verification scope</summary>

The [23 recorded pairs](hash-challenge/collision_witnesses.json) cover width 200 at 2 rounds, width 800 at 3–6 rounds, and width 1600 at 5–6 rounds. Each fixture gives the start round, both message lengths, the expected digest, and its source record. The 2-round width-200 start-9 pair and the 5-round width-1600 start-0 pair of 2,878-bit messages also pass a full-state equality check.

At width 800, the 5-round start-0, 1,278-bit pair took 9.443 ms. At width 1600 and 5 rounds, the start-0 pairs of 1,438 and 2,878 bits took 0.899 ms and 0.187 ms, respectively.

</details>

### Preimage leaderboard

| Width / rate (bits) | Best official practical result | Verified here in the contest window |
| :--- | :--- | :--- |
| **200 / 40** | **2 rounds**, start 3, 517 bits. Lin, Yu, Lu & Shen (2023). [Submission][k-p200] | **2 rounds**, start 3, **477 bits** for the same target `024a5518e1e95db53219` |
| **400 / 240** | **4 rounds**, Lin, Yu, Ren, Lu & Shen (2024). [Submission][k-p400] | — |
| **800 / 640** | **5 rounds**, Lin, Yu, Dong, Wu & Shen (2025), 27 blocks. [Announcement][k-p800] | — |
| **1600 / 1440** | **4 rounds**, Liu & Guo (2016), 2,878 bits. [Submission][k-p1600] | — |

<details>
<summary>Extended-window and partial-match experiments</summary>

| Configuration | Checked result |
| :--- | :--- |
| **200-bit width · 3 rounds · start 93** | Complete 398-bit zero-IV message for `d8ed85692afbee4c99ce`. Its round window is 93–95, extending beyond the contest start range of 0–15 |
| **1600-bit width · 5 rounds · start 0** | Five 1,438-bit messages with partial matches to `653bc0f87d264f0857d0`. The best total is 65 of 80 bits and the best prefix is 34 bits, in separate samples |
| **1600-bit width · 5 rounds · start 73** | A complete 5,758-bit message matches `653bc0f87d264f0857d0` in the extended round window (`b1600-5r-start73-preimage`). Four archived internal states with nonzero capacity also reproduce the target under the raw permutation. The original benchmark reported 45 such states |

The [preimage fixture file](hash-challenge-Preimage/results.json) contains complete messages, partial matches in Keccak's least-significant-bit-first order, and raw states. The runners check these three kinds of records against their corresponding conditions.

</details>

## RIPEMD collisions

Estimates are in equivalent compression function calls at the indicated step count.

| Collision | Shared output (hex) | Estimated time complexity |
| :--- | :--- | :--- |
| [RIPEMD-128 · 64-step semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/ripemd128.html#record-64) | `cf3fc2d3d393d00095ccbd7e18f47e73` | 2<sup>49.3</sup>–2<sup>50.2</sup> |
| [RIPEMD-160 · 50-step standard-IV hash collision](https://dayancryptolab.github.io/WishfulCryptanalysis/ripemd160.html#record-50) | `7734db6b597760a1dab8cd58aa6cef0a1808676d` | Not reported for the 7-block pair |
| [RIPEMD-160 · 48-step standard-IV hash collision](https://dayancryptolab.github.io/WishfulCryptanalysis/ripemd160.html#record-48) | `f25a677ad54ecfc253f008a945f19b248d54a041` | 2<sup>35.21</sup>–2<sup>35.68</sup> |
| [RIPEMD-160 · 47-step standard-IV hash collision](https://dayancryptolab.github.io/WishfulCryptanalysis/ripemd160.html#record-47) | `2fac7b1be9bd954855c394c08b8e9cb0d49accf3` | 2<sup>37.81</sup>–2<sup>38.51</sup> |

<details>
<summary>RIPEMD-128 · 64-step message pair (64 bytes each, hex)</summary>

**Message 1**

```text
83b0d2d2700f2ff7aae65e83f62537ae3e88745128d2b18ddce04f01709b08d9088c5cef6044aafbf1aab1e75c6eb4e379150bfe384c49bdd7983111ab7ae437
```

**Message 2**

```text
83b0d2d2700f2ff7aae65e83f62537ae3e88745128d2b18ddce04f01709b08d9088c5cef6044aafbf1aab1e75c6eb4e379150bfe384c49bdd7983191ab7ae437
```

</details>

<details>
<summary>RIPEMD-160 · 50-step message pair (448 bytes each, hex)</summary>

**Message 1**

```text
b3ed502db2112c1406ce0dcf810b6e5c80488e8ce1500eb9bb49a501d7aa003a25390204c8ce27b2a250ac8b6d902db6592830727fe5ece84f346455a92ea9cd5f42029a8dc748d3a54207349733741700971fe1582dee3a19df0dc0ed8d7668070bd52324804ea0cb126452069d0d1bfa1a5821769f585cb55014f91a91df4a781a1669eaeb426fa84e1f459ce9855740a06baf5f6f762771d00bc141a9f8ccc7eebe3b34ad41a5c39350090dd58ec172a54eba29409059a7edd0110b30b5a48dd4d48e4668a54f3c32be6e701d5e2c783781c9f90d0022f62601101fe021b16ff5875df404db4589839a81fc9217c071be499c6bc17c854b7ab543b43c6ab20e70a6311d5a36aef5d9b6752c6f3e5c46611de84450fa8dbebea5adde0749f93738f3185c2d79eb246f294dfa1aeb47ee87b29aa5f9ee02d6b3c3419a00fc368c52156a44b1430f292a1bea1d1e723672f341c250812df3c2207f3db9b41d6d1d379ba7390e3363374dca7056b7b60870a342cde59d667e5c6d6eba0053dc88b70faf326e0ac9200b023efdec206d1f0eed27384b1e528435be96e754bdb7239e1776f396c880b056246507d95ad3599dd527ac0e9a3026b175d78876af296c
```

**Message 2**

```text
b3edd02cb2112c1406ce0dcf810b6e5c80488e8ce1500eb9bb49a501d7aa003a25390204c8ce27b2a250ac8b6d902db6592830727fe5ece84f346455a92ea9cd5f42029a8dc748d3a54207349733741700971fe1582dee3a19df0dc0ed8d7668070bd52324804ea0cb126452069d0d1bfa1a5821769f5858b55014f91a91df4a781a1669eaeb426fa84e1f459ce9855740a06baf5f6f762771d00bc141a9f8ccc7eebe3b34ad41a5c39350090dd58ec172a54eba29408f59a7edd0110b30b5a48dd4d48e4668a54f3c32be6e701d5e2c783781c9f90d0022f62601101fe021b16ff5875df404db4589839a81fc9217c071be499c6bc18c854b7ab543b43c6ab20e70a6311d5a36aef5d9b6752c6f3e5c46611de84450fa8dbebea5adde0749f93738f3185c2d79eb246f294dfa1aeb47ee87b29aa9f9ee02d6b3c3419a00fc368c52156a44b1430f292a1bea1d1e723672f341c250812df3c2207f3db9b41d6d1d379ba7390e3363374dca7056b7b60870a342cde79d667e5c6d6eba0053dc88b70faf326e0ac9200b023efdec206d1f0eed27384b1e528435be96e754bdb7239e1776f396c880b056246507d95ad3599dd527ac0e9a3126b175d78876af296c
```

</details>

<details>
<summary>RIPEMD-160 · 48-step message pair (320 bytes each, hex)</summary>

**Message 1**

```text
55f74861e46acefa116eac0eab2abec379657382bf9de817b2d33355350656e8a76bc374b26b0aaca60b93ece540c25f454acc13ba60c41f70b9189fbe092162c4eb020b5e24a84092fd11b8dd74056c6891f4bbc3168c3aa2c55fafa4005db3e30ba14d868d6838b60cdd1b848f49240ded4bcfa81f4ee1ef450521a23dbef4e621f978cbbfcef497280fb2aacf9c09f0525d7bfaa316966a18b8b8be498e77b9eac8648df00b522159cc4f63d920e9e33a068639ad1bb7e2dfc2fde7042c53f36e2728152e11a841ee8eec14a1f459075fbab47014cac9f5fa89c4b0d247aa331daf813c7d154d889d355ca69321977c8a329f1e1ec7459c2faed87902d7ddade7548f4c4a87ca6e6d2e493b37a7072e4d4f9a5b2b767af317c5a3ed13e6afddb8aa2d643712170c72f6a980d7b911e5d844c25340e5f2496d1e91181a51eb
```

**Message 2**

```text
55f64861e46acefa116eac0eab2abec379657382bf9de817b2d33355350656e8a76bc374b26b0aaca60b93ece540c25f454acc13ba60c41f70b9189fbe092162c4eb020b5e24a84092fd11b8dd74056c6891f4bbc3168c3aa2c55fafa4005db3e30ba14d868d6838b60cdd1b848f49240ded4bcf981f4ee1ef450521a23dbef4e621f978cbbfcef497280fb2aacf9c09f0525d7bfaa316966a18b8b8be498e77b9eac8648df00b522159cc4f63d920e9e33a068639ad1bbbe2dfc2fde7042c53f36e2728152e11a841ee8eec14a1f459075fbab47014cac9f5fa89c4b0d247aa331daf813c7d154d889d355ca69321977c8a329f1e1ec6459c2faed87902d7ddade7548f4c4a87ca6e6d2e493b37a7072e4d4f9a5b2b767af317c5a3ed13e6afddb8aa2d643712170c72f6a980d7b911e5d844c25340e572496d1e91181a51eb
```

</details>

<details>
<summary>RIPEMD-160 · 47-step message pair (512 bytes each, hex)</summary>

**Message 1**

```text
90ec50a1bb2ffc9cc4d2429debae02484a26b77bb9317902e838513daf839494bf305ff394406b871a11440d9334a3979d851d90404e58cfe7c4c4d13da936f7a68e97640498ea62892826f547679fb6767436c253da4ce73feb23422bef515c6464ce762334c7240cce1e3f33dc96903ea3d5fcdd8c71e7064caef4b278eb4875b6462e131e64a4c28ccd78877a13435e23945bbc685d516c8dcf5a9fb05a94ec26bd38b151f1d6f82f0a09060b45fb9703b2dcb3d359fe727af91cd206e8c3b34aa38887cb112b61f7eb659c10179108a64a3b09dc49f5ce625a77fa37e0afebbba86d2d8f5f5639996604c5a9e3f6bee298f6636de725b996d759b0f059b29e319e1fb5ec3540699b551ee9eb7bf347ff5ae4805d6cfd0dd75c355c463fb65b3fb92b4739340243cb6586e8bf9d7284e2b94ac92545b334f6309aec54efae0f3b62cb88dcc416babcc8848e31725a5dd400b658d94eed5db78ddd7ed885630b0d5c385c651727bcf7bc9eb9759de4159b3d1ba7a26fd87e23d203462cbd7ebd953f28c342617fae53916448b77ee3071c24ea0dfc6e417283ed3b185a2db4014199068c46635f854d97e7f757c81ac55b888ef1d9af15ca2000592b6e4babfc7e75168a5ac1f06857fba1a5352b7015e64c4b6174f832ba6aa3e8651224a03417455e74f58b9bcccc74ecdbe7579398e0973815ad502b30a1895a6c697afe
```

**Message 2**

```text
90ed50a1bb2ffc9cc4d2429debae02484a26b77bb9317902e838513daf839494bf305ff394406b871a11440d9334a3979d851d90404e58cfe7c4c4d13da936f7a68e97640498ea62892826f547679fb6767436c253da4ce73feb23422bef515c6464ce762334c7240cce1e3f33dc96903ea3d5fcdd8c7167064caef4b278eb4875b6462e131e64a4c28ccd78877a13435e23945bbc685d516c8dcf5a9fb05a94ec26bd38b151f1d6f82f0a09060b45fb9703b2dcb3535afe727af91cd206e8c3b34aa38887cb112b61f7eb659c10179108a64a3b09dc49f5ce625a77fa37e0afebbba86d2d8f5f5639996604c5a9e3f6bee298f6236de725b996d759b0f059b29e319e1fb5ec3540699b551ee9eb7bf347ff5ae4805d6cfd0dd75c355c463fb65b3fb92b4739340243cb6586e8bf9d7284e2b94ac9e544b334f6309aec54efae0f3b62cb88dcc416babcc8848e31725a5dd400b658d94eed5db78ddd7ed885630b0d5c385c651727bcf7bc9eb9759de4159b3d1ba7b26fd87e23d203462cbd7ebd953f28c342617fae53916448b77ee3071c24ea0dfc6e417283ed3b185a2db4014199068c46635f854d97e7f757c81ac55b888ef1d9af95ca2000592b6e4babfc7e75168a5ac1f06857fba1a5352b7015e64c4b6174f832ba6aa3e8651224a03417455e74f58b9bcccc74ecdbe7579398e09738152d512b30a1895a6c697afe
```

</details>

## SHA-256 collisions

The SHA-256 results cover semi-free-start (SFS) collisions in the reduced-round FIPS 180-4 SHA-256 compression function (`r = 0..N-1`, feed-forward output `(cv + S_N) mod 2^32`). Values are encoded as big-endian 32-bit words.

| Collision | Shared output (hex) | Estimated time complexity |
| :--- | :--- | :--- |
| [SHA-256 · 45-round semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/sha256.html#record-45) | `238e6e1908426cde677e6864738cc9aee41d50b878848928c4300821ccea5d5d` | Not reported |
| [SHA-256 · 44-round semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/sha256.html#record-44) | `75fc4e06f5a06f6c2d0056a2c5146359fa3a7da0cf42495003d35490809bad97` | ≈ 2<sup>36</sup> |

<details>
<summary>SHA-256 · 45-round witness (chaining value and message pair, hex)</summary>

**Chaining value (`cv != IV`, 32 bytes)**

```text
724405547a26e34e5f29dc65e0bcc5eaad06c08ef950be4d63f0e39e124fe773
```

**Message 1 (64 bytes)**

```text
c89e4cb62f6beafc9083dfc114d766a0b3720402227a2e956c6aaf119f369dfb568e79885ffe53cd3c079e22a2f8f7f4b903e78796f27f49897475f32d3d7880
```

**Message 2 (64 bytes)**

```text
c89e4cb62f6beafc9083dfc114d766a0b3720402227a2e950117acc66558839d35ae82c7f56bc4562fd25a2982f8f7f43903e78796f27f49897475f3b9b80666
```

</details>

<details>
<summary>SHA-256 · 44-round witness (chaining value and message pair, hex)</summary>

**Chaining value (`cv != IV`, 32 bytes)**

```text
187c6167e04ccc958e326ac713794c082d57e4ddd1e1866912fe27fe19d25e01
```

**Message 1 (64 bytes)**

```text
8970ed595c485506b2e31691bfdec12f0646108cc059b20f0d88f3db44066c19ea0744423249fb54829af44b5e8287e21104385681f16fde3ace6191bffdf9ee
```

**Message 2 (64 bytes)**

```text
8970ed595c485506b2e31691bfdec12f0646108c85af1d5362cf784a1ee7818c92e076febe9c3153609ab44bde8287e21104385681f16fdeae4b1f7710637d4e
```

</details>

## SHA-512 collisions

The SHA-512 results cover semi-free-start (SFS) collisions in the reduced-step FIPS 180-4 SHA-512 compression function (`r = 0..N-1`, feed-forward output `(C + S_N) mod 2^64`). Values are encoded as big-endian 64-bit words.

| Collision | Shared output (hex) | Verification |
| :--- | :--- | :--- |
| [SHA-512 · 44-step semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/sha512.html#record-44) | `869052d31352b740489c27cca8e1bb8488e0f0c1bcae7521f2301e62d7ba722d06fc548f2e411db8c7c17ed91d86f5c2db350d09b84c9d0744fa836eaa447979` | Independently verified (diverges after 45 steps) |
| [SHA-512 · 43-step semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/sha512.html#record-43) | `7f7e4ba50090e2b991ba4bda70e1244a6afbd4ccd5c32f8d345bd9e61319cd7d4e978b4b16db62914c64d48bd34e8528ab076d770e9679c7a725afc04caff76e` | Independently verified (diverges after 44 steps; padded hash matches) |
| [SHA-512 · 42-step semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/sha512.html#record-42) | `142ce86008a838f4d1c1a30cc7d755e5695458ca18cb1045a25c7f2ef2dc09ee07f29e9941b82a1331abf9b281ceeef2cc18f24c7a1fc9c4e0a826706a62e6c0` | Independently verified (diverges after 43 steps; padded hash matches) |
| [SHA-512 · 41-step semi-free-start collision in the compression function](https://dayancryptolab.github.io/WishfulCryptanalysis/sha512.html#record-41) | `0b448be61ce5bf547d2b7f3018548574e3cb332fda7774d021382b2db90f37639f8e51e35106bbe5205b07848a181e0761f136670c3fe28a625ea4db4ef91410` | Independently verified (diverges after 42 steps) |

<details>
<summary>SHA-512 · 44-step witness (chaining value and message pair, hex)</summary>

**Chaining value (`cv != IV`, 64 bytes)**

```text
3e3c9bf26c65de8f04862dd019bf1c39d41e77a409288f5b560b4fcc65a6176f7f88d573efeb2eaa4a83ed6a88672975ce207977b11d948f6c0dc23b565c7381
```

**Message 1 (128 bytes)**

```text
9f628c298ee99afb52f7c276f8abb1d9f35c43c16bc9e7b3593b945360a643457b833873fe0a5126933f5e59ebadce371f29f74ab7c7a63d1c4b8f5d24bb5005d1a9764da3ae3361e8862d0d5ac0c422bda2fe91701b9a61ed20de2b18158a4cea56315da441d831ee4fa1bf32703f9401a0b0aee06c268e4957647d50d5bed3
```

**Message 2 (128 bytes)**

```text
9f628c298ee99afb52f7c276f8abb1d9f35c43c16bc9e7b3593b945360a643459cc7f99c79632babf202ef78a99cbd601705be3038b5ee478d6b16fc75b7bf389e57df33c4f999e0e87a2cfd3c024423bda2feb1f09b9a61ed20de6b98158a48ea5631dda441d83110484edc79c9aaea68c68ff25aa5aa585d5b029206d2d53e
```

</details>

<details>
<summary>SHA-512 · 43-step witness (chaining value, message pair, and padded hash, hex)</summary>

**Chaining value (`CV != IV`, 64 bytes)**

```text
829ac53df57a3ae3977781a0d295f7f56175a8f479ad45cbaae6a738c4479709ea542dbd4132c99d6b2d405469f94f0fc9e47ed40a070af46b4851fe65869151
```

**Message 1 (128 bytes)**

```text
0a3c6a0fcc4c74e947048b8c7c63a02e80f0376cf2b560e599adefe9304915e97a742b5a8fa122bf62d4de9eaadd788849a2bdc321630620fb5655612880a2fa89f1c07ac4a92f4d9d8f97a63c6a019f47a7a551e2361f5fdb3e35c4aafb13d42c2066b6ee655fc839fda80f7849449165d201d793ba633f42ea66aac65a9c43
```

**Message 2 (128 bytes)**

```text
0a3c6a0fcc4c74e947048b8c7c63a02e80f0376cf2b560e5cf017935644af01f1549e22975e969ec00e670439ee8cf1f4ebb331a1e95dc410b177dc331a805d36809f879d30e3749a5a797a83c9201a14fa7a555fa361f5fdb3e35ccaafb13dcab320be92139688ad993313c7cbb7a63e53d54825417e29e6de23a3b22da9bd5
```

**Padded 43-step hash `H_43(pad)` (64 bytes)**

```text
e3900f5204bd9d87cc1443ff8b0779ac4522c15079a6f5cdc9533b96740d360b628ab3b9914f6b37319621aaf2bb8def25e9fa832c764ab8a9b3b56135cfd838
```

</details>

<details>
<summary>SHA-512 · 42-step witness (chaining value, message pair, and padded hash, hex)</summary>

**Chaining value (`CV != IV`, 64 bytes)**

```text
41c8ec26d07277b8785a13d2a7e53477ab48fc809c8bdd04ab0a4ac7adc30070b04736cdb9c44eff874e3671b469d6c935ebbc5fe833aee4e53770a2ffbec888
```

**Message 1 (128 bytes)**

```text
fae7646d9434f102cfbfbde841600ccd4c2b62a68f756aeec98ed24b6f8154c63991a42bfc60bedc20d3fe0ff279791d4fa3ec0ce4623f67e5b581949557394ca994caf4ea6d6c5e705226fe2b8e6c570957c2231b78631a7f9059f2e6a37e82eb589c90d0b224acc0d63bafa5ecbf0e460c90f51d864f8d4bdd1f6557f8078c
```

**Message 2 (128 bytes)**

```text
fae7646d9434f102cfbfbde841600ccd1a004686f65419dd72c35f94cc3577693e1767c2c48b811285e979cd109da4477885b65c5823d56e541c6f926bdd502ca74747dfe348642ecfaf32fc357e5c57432cf090df829d1e00e4804afee61503f05adde7d12aa4aec2de8bb1e76cbf0a4e2cd1759d864f8d5bfd5fe557f8078c
```

**Padded 42-step hash `H_42(pad)` (64 bytes)**

```text
41cfe387148f566ebeeecb53c8a3c6978e93c42aaedcd71f2df6413fc366a52399ce528f25212421b94979ca20818fd47647240d2edff84cf4c16db7b3973e63
```

</details>

<details>
<summary>SHA-512 · 41-step witness (chaining value and message pair, hex)</summary>

**Chaining value (`C != IV`, 64 bytes)**

```text
2bcfd54480890f7e7d286b72f3d1a9e81e6b3f02552a026936f03165e655348170ea3d6ca84b64be77c49a66cac95d832c0c8b49159de9c324cb5187303f7be7
```

**Message 1 (128 bytes)**

```text
6328f8d4f46ef1e47a22540d48365f40af3619da9f10fa36486966787cfc4348c10cd317e7058e147c047afbbc360f1cc94f2a1e434933540abd813f9675b0013603a4466af3a2f7a8485f536b0541c48a21f4dcb049a66c915f68dc0e8ae7615f9952bc0340d0058a693a945e185f9606833fab23d26681a2622dd08c677ff8
```

**Message 2 (128 bytes)**

```text
c45bd1978e333c367d184dcc94737f798a9daad3072be0d2e9fb5b2c77b0df51deef886d81ea27cea6ee84dda23911afa41fc09d758185c5ca580f18e0cd472d93eaef8c4355a126ba766d6bb60f426fd021d0541d9945ff7b22382f0e2a675f91b7d6585dc0d0091170454dde185f96f6b1ba2b23d26681825fadd08c677ff8
```

</details>

## SM3 collisions

The SM3 results cover semi-free-start (SFS) collisions in the reduced-round SM3 compression function. Each pair consists of two distinct messages with the same chosen initial value.

| Rounds | Message pairs | GitHub upload (UTC) | Verification |
| :--- | ---: | :--- | :--- |
| **29** | 1 | [2026-12-17 16:37:38][sm3-upload] | Marked as verified in the experiment record |
| **28** | 4 | [2026-12-17 16:37:38][sm3-upload] | Checked with two independent implementations |
| **25** | 3 | [2026-12-17 16:37:38][sm3-upload] | Independently verified |

For **25 rounds**, the median time per collision was **5.22 seconds** across 29 runs on one CPU core. This corresponds to approximately 2<sup>27.5</sup> calls to the 25-round compression function. The 28- and 29-round records do not report runtimes or cost estimates.

[sm3-upload]: https://github.com/DayanCryptoLab/WishfulCryptanalysis/commit/d1b5e7938d740f634c4f030b55079f81495a75f2

## Ascon collisions

The Ascon result covers a standard-IV collision for 2-round Ascon-Hash256 (`Ascon-Hash256[2r]`, NIST SP 800-232 with the 2-round permutation using the last two round constants `0x5a` and `0x4b` for initialization, absorbing, and squeezing).

| Collision | Shared output (hex) | Verification |
| :--- | :--- | :--- |
| [Ascon-Hash256 · 2-round standard-IV collision](https://dayancryptolab.github.io/WishfulCryptanalysis/ascon.html#record-2) | `43ec27c5c7b3d4860fe005a02ceef7647df99081ad16e501b6942a93bd7bac7c` | Independently verified (full 320-bit state collision after 6 rate blocks) |

<details>
<summary>Ascon-Hash256 · 2-round message pair (48 bytes each, hex)</summary>

**Message 1**

```text
211ce4b65dc512b2b32808bce35058c843ce28032f94796387e0ee05d2942e3ace71a694861a1c000000000000000000
```

**Message 2**

```text
211ce4b65dc512b2b32808bce35058c843ce28032f94796387e0ee05d2942e3a75f0b39f5f3f1f45bad753115ed871f5
```

</details>

## Verify the results

From the repository root, run the commands below with Python 3 and a C++17 compiler. The checks run offline on the bundled inputs.

```sh
verify_dir=$(mktemp -d) &&
c++ -std=c++17 -O2 -Ihash-challenge/vendor \
  hash-challenge/verify_crunchy.cpp hash-challenge/vendor/*.cpp \
  -o "$verify_dir/verify_crunchy" &&
python3 -E -B hash-challenge/verify_results.py "$verify_dir/verify_crunchy" &&
python3 -E -B hash-challenge-Preimage/verify_results.py "$verify_dir/verify_crunchy" &&
python3 -E -B aes-challenge/verify_all_results.py
```

| Suite | Expected checks | Inputs |
| :--- | :--- | :--- |
| Keccak collision | **23 pairs**, including 2 full-state collisions | [Collision fixtures](hash-challenge/collision_witnesses.json) |
| Keccak preimage | **12 checks**, including 3 complete messages, 5 partial matches, and 4 raw states | [Preimage fixtures](hash-challenge-Preimage/results.json) |
| AES collision | **16 pairs** and 3 FIPS 197 known-answer vectors | [AES fixtures and tests](aes-challenge/verify_all_results.py) |

<details>
<summary>cryptAnalysisAgent paper fixture index</summary>

The fixed inputs from the paper appear inside the challenge suites. Look for these IDs in the verification output.

| Paper result | Fixture IDs |
| :--- | :--- |
| Keccak, width 200, 2-round full-state collision | `b200-2r-s09` |
| Keccak, width 800, 5- and 6-round collisions | `b800-5r-s00-638b-a`, `b800-6r-s14` |
| Keccak, width 1600, 5-round collisions | `b1600-5r-s00-1438b-a`, `b1600-5r-s00-2878b-a` |
| Keccak, width 1600, 6-round collisions | `b1600-6r-s00`, `b1600-6r-s18` |
| Keccak, width 200, 2-round contest and 3-round extended-window preimages | `b200-2r-start3-shortened`, `b200-3r-start93` |
| Keccak, width 1600, 5-round extended-window preimage | `b1600-5r-start73-preimage` |
| AES-128-MMO, 6- and 7-round SFS and 4-round fixed-IV collisions | `2A-1`, `2A-2`, `2B-1` |
| AES-128-DM, 6-round SFS collision | `1A-5` |

The original independent Python checks and manifests are in the [first archive commit](https://github.com/DayanCryptoLab/WishfulCryptanalysis/tree/6dcc94a4f2db57dcd38a072ea6c265fae754638d/cryptAnalysisAgent/).

</details>

The C++ verifier uses KeccakTools at commit `3473478` with its CC0 notices and a C++17 compatibility change for the sponge-state buffer. [KeccakTools source](https://github.com/KeccakTeam/KeccakTools/tree/3473478bf9c10bf95879cd8960c7409fee313162/Sources)

## Citation

Cite the paper using the BibTeX entry from [IACR ePrint 2026/2965](https://eprint.iacr.org/2026/2965).

```bibtex
@misc{cryptoeprint:2026/2965,
      author = {Guoxiao Liu and Keting Jia and Hongbo Yu and Zongyue Wang and Tianshuo Cong and Junfeng Fan and Anyu Wang and Xiaoyun Wang},
      title = {Do Alice and Bob Dream of the Oracle? Wishful Cryptanalysis},
      howpublished = {Cryptology {ePrint} Archive, Paper 2026/2965},
      year = {2026},
      url = {https://eprint.iacr.org/2026/2965}
}
```

[qbd-experiments]: https://github.com/biwenquan/Guess-and-determine-Rebound
[qbd-zero]: https://iacr.org/submit/files/slides/2025/crypto/crypto2025/137/137_slides.pdf#page=28
[taiyama]: https://eprint.iacr.org/2024/1508
[taiyama-vector]: https://cic.iacr.org/p/3/3/42/pdf#page=39
[dglp]: https://eprint.iacr.org/2022/731
[keccak]: https://keccak.team/crunchy_contest.html
[k-c200]: https://keccak.team/crunchy_mails/coll-r2-w200-20230104.txt
[k-c400]: https://keccak.team/crunchy_mails/coll-r5-w400-20261031.txt
[k-c800]: https://keccak.team/crunchy_mails/coll-r5-w800-20160711.txt
[k-here800]: https://keccak.team/crunchy_mails/coll-r6-w800-20261113.txt
[k-c1600]: https://keccak.team/crunchy_mails/coll-r6-w1600-20170226.txt
[k-p200]: https://keccak.team/crunchy_mails/pre-r2-w200-20230822.txt
[k-p400]: https://keccak.team/crunchy_mails/pre-r4-w400-20241116.txt
[k-p800]: https://keccak.team/2025/crunchy_october2025.html
[k-p1600]: https://keccak.team/crunchy_mails/pre-r4-w1600-20161211.txt
