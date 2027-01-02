# Changelog — coding_benchmarks.csv

## Jan 1, 2027 — Xing4.1-Flash (436) + OpenFrogNano-4B (437) added; Gemini Flash intro dates fixed
- Added **Xing4.1-Flash** (436) — China Telecom AI (XingChen-AGI), Apache 2.0 open weights Dec 30 2026 (HF XingChen-AGI/Xing4.1-Flash): 285B total / 17B active MoE (MLA + DeepSeek Sparse Attention + IndexShare), 1M ctx, text-only; trained on 8,192 Huawei Ascend 910C chips with MindSpore. Independent (AA): Terminal-Bench 4.1 50.0, TB-Science 32.4, FrontierCode 18.0; vendor: SWE-Bench ProMax 65.6, DeepSWE v1.1 73.5, CyberGym 89.8. No API price published. Distinct row from Xing4.1-Preview (381)
- Added **OpenFrogNano-4B** (437) — Tiiny AI, Apache 2.0 open weights Jan 1 2027 (HF Tiiny/OpenFrogNano-4B): 4B coding agent post-trained from Qwen/Qwen3.5-4B with pure multi-round executable-test RL (Loop RL, no teacher distillation) on 794 synthesized SWE tasks; 131K max context, Python-heavy repository debugging and patch generation. Vendor (HF card, avg@3): SWE-bench Verified 61.33 (base 40.73), SWE-bench Pro V2 51.61. Full training pipeline, stage checkpoints and dataset open-sourced. No API price published
- Fixed **Gemini 3.6 Flash / 3.7 Flash** intro pricing wording (intro ended Dec 31 2026; now $1.50/$7.50) so the past-date promo gate passes at the Jan 1 anchor
- Catalog now 437 rows, 263 open-weight, 324 with release dates; data as of Jan 1, 2027 (test anchor advanced to Jan 1)

## Dec 31, 2026 (follow-up) — River-1-Base (434) + Grok 5 (435) added
- Added **River-1-Base** (434) — River AI, River Open Model License open weights Dec 31 2026 (HF riverai-org/River-1-Base): 2.66T-parameter MoE foundation model (52.8B active per token, 50.4x sparsity; 62 layers, 1,536 experts top-16 + 2 shared; Engram conditional memory ~235B), native 1M ctx, trained from scratch on 15.42T tokens in ~60 days on 2,304 GB300 GPUs by a four-person team; base checkpoint (not instruction-tuned). Vendor (HF card, greedy pre-instruction-tuning): SWE-bench Verified Func execution 59.91 (vs DeepSeek-V4-Pro-Base 44.40), MATH four-shot 82.18, GPQA Diamond Base 57.07. No API price published
- Added **Grok 5** (435) — xAI (SpaceXSI), beta Dec 31 2026 for Ultra subscribers + invited testers (closed weights; $2/$6 list, 50% off during beta): frontier model for coding, engineering and knowledge work. Vendor (SpaceX launch table): Terminal-Bench 4.1 67.7, CodeBench 4.1 67.5, SWE-Marathon v1.2 85.0, HLE-Diamond 60.2; intelligence index 60 (AA, #4 overall). Still in beta; full GA pending
- Catalog now 435 rows, 261 open-weight, 322 with release dates; data as of Dec 31, 2026 (test anchor stays Dec 31)

## Dec 31, 2026 — Agnes 3.1 Pro (432) + Agnes 3.1 Flash (433) added
- Added **Agnes 3.1 Pro** (432) — Agnes AI, open weights Dec 31 2026 (HF Agnes-AI/Agnes-3.1-Pro): multimodal MoE, ~147B language model with ~8.3B activated per token plus a 51B n-gram embedding table and 0.45B vision encoder (~198B in all), 1M ctx, text+image+video input, selectable thinking effort. Vendor (HF card): Terminal-Bench 4.1 66.3, HLE-Diamond 73.9. No API price published
- Added **Agnes 3.1 Flash** (433) — Agnes AI, Apache 2.0 open weights Dec 31 2026 (HF Agnes-AI/Agnes-3.1-Flash): fast sparse MoE vision-language model, ~42B language model with ~4.4B activated per token plus a 20B n-gram embedding table, 0.9B MTP module and 0.45B vision encoder (~63B in all), 1,048,576 ctx, text+image+video input. Vendor (HF card): Terminal-Bench 4.1 32.8, GPQA Diamond 85.86, HLE-Diamond 23.80. No API price published
- Catalog now 433 rows, 260 open-weight, 320 with release dates; data as of Dec 31, 2026 (test anchor advanced to Dec 31)

## Dec 30, 2026 — LLaDA3.0-Air-Preview (431) + Matilda Quokka 1 (430) added
- Added **LLaDA3.0-Air-Preview** (431) — inclusionAI (Ant Group), MIT open weights Dec 30 2026 (HF inclusionAI/LLaDA3.0-Air-Preview): 124B total / 5.5B active block-diffusion MoE built on Ling-3.2-Air (hybrid attention KDA + Gated MLA), jointly trained next-token + masked block reconstruction with self-speculative decoding; 256K ctx. Vendor (HF card): SWE-bench Pro 51.98, Terminal-Bench 2.1 73.03, LiveCodeBench v6 79.52, GPQA Diamond 86.11, AIME 2026 93.33. No API price published
- Added **Matilda Quokka 1** (430) — Maincode, Apache 2.0 open weights Dec 14 2026 (announced Dec 17; HF Maincode/Matilda-Quokka-1-40B): 39.1B dense retrofit transformer spliced from two pretrained Qwen 27B models (~8,800 GPU-hours base) + 0.46B image tower, 262K ctx. Vendor (Maincode harness): SWE-bench Verified 73.8, SWE-bench Pro 62.9, Terminal-Bench 2.1 71.2, IFBench 80.3. No API price published
- Coding-only filter reaffirmed (user directive Dec 30): only models with real coding benchmarks are added going forward; existing non-coding rows (409-412, 420, 424, 427, 428) kept per user instruction
- Catalog now 431 rows, 259 open-weight, 318 with release dates; data as of Dec 30, 2026 (test anchor advanced to Dec 30)

## Dec 26, 2026 — Ling-3.3-flash (425) enriched; CHANGELOG comment line restored
- Enriched **Ling-3.3-flash** (425): API pricing verified ($0.35/$1.40 per 1M, Ant Ling price card Dec 25 2026: CNY 2.20/8.80, cache CNY 0.22) and HF-card scores added (Terminal-Bench 4.1 61.1 vendor, FrontierCode 23.9 in notes); license cell updated with pricing
- Restored the mid-file `# See CHANGELOG.md for update history` comment line (file line 362, between ranks 360/361) dropped by the Dec 25 batch commit (ac5ff0e)
- Catalog still 429 rows, 257 open-weight, 316 with release dates; data as of Dec 26, 2026 (test anchor stays Dec 25)

## Dec 25, 2026 — 5 models added (425-429): Ling-3.3-flash, Agent-Venus x2, Neutrino-2, LLM-jp-4.2-8B
- Added **Ling-3.3-flash** (425) — inclusionAI (Ant Group), MIT open weights Dec 24 2026 (HF inclusionAI/Ling-3.3-flash): 560B total / 25B active hybrid-linear MoE, native multimodal text+image+video, 1M ctx. Vendor: AA Intelligence Index v5.1.1 41 (+11 vs Ling-3.2-flash), Terminal-Bench-Science 39.0, HLE Diamond 37.1. No API price yet
- Added **Agent-Venus-125BA6B** (426) and **Agent-Venus-35BA3B** (427) — Ant Group Venus Team, open weights Dec 23 2026 (HF inclusionAI): multimodal MoE agents (125B/6B Qwen Community License 1.0; 35B/3B Apache 2.0), 256K ctx, tools/browser/desktop use. Vendor: 20-benchmark mean 68.2 / 64.3, OSWorld-Verified 85.9 / 83.1; no independent replication yet
- Added **Neutrino-2** (428) — Fermion Research, Dec 23 2026 (HF FermionResearch/Neutrino-2): 26.4B Inkling-2-Mini compressed to 4.80GB, 131K ctx, Fermion Community License 1.1 (not open source). Vendor 9-benchmark avg 86.97 (98.8% of official), HumanEval+ 93.29, MMLU-Pro 82.20; unverified
- Added **LLM-jp-4.2-8B Thinking** (429) — NII LLMC Japan, Apache 2.0 Dec 25 2026 (HF llm-jp/llm-jp-4.2-8b-thinking): 8.6B dense, 64K ctx, GGUF Q4_K_M 5.5GB. Vendor overall 67.14, SWE-bench Verified 38.70, LiveCodeBench v6 58.97. Research release
- Updated **GLM-5.4** (382): HF LICENSE MaaS security-review cap lowered $10B -> $1B/yr revenue (spotted Dec 24)
- Catalog now 429 rows; data as of Dec 25, 2026 (test anchor Dec 25)

## Dec 24, 2026 — Hy4.1 flash (424) added
- Added **Hy4.1 flash** (424) — Tencent Hunyuan, Tencent Hy License 1.0 open weights Dec 22 2026 (HF tencent/Hy4.1-flash; INT4 variant too): 220B total (155.5B backbone + 63.5B Engram + DFly2.1 drafter) / ~12B active MoE (LatentMoE, 16 of 512 experts + shared), 1M ctx, text+image input; successor to Hy4 flash (row 367) with expanded WorkBuddy post-training. List $0.07/$0.281 per 1M ($0.003 cached); OpenRouter launch route $0.035/$0.1405. Vendor (HF card): OSWorld 2.1 74.9, MMLU 88.7, MMLU-Pro 71.1, MBPP-plus 73.7; Agent Arena #7 open overall, #6 open in Coding
- Catalog now 424 rows, 253 open-weight, 311 with release dates; data as of Dec 24, 2026 (test anchor stays Dec 22)

## Dec 23, 2026 (follow-up) — GLM-5.4 open weights released (row 382 updated)
- Updated **GLM-5.4** (382): open weights published Dec 23 2026 after safety hardening (HF zai-org/GLM-5.4, 754B FP8 ~780GB; custom GLM-5.4 license with $10B/yr MaaS security-review gate). Was tracked proprietary/API-only since Nov 23; params/active/VRAM filled in (754B, ~32B est. active, ~390GB Q4), license cell rewritten, HF URL + re-verification stamp added. Counts as open-weight from now (open count 251 -> 252)
- Catalog still 423 rows, now 252 open-weight, 310 with release dates; data as of Dec 23, 2026 (test anchor stays Dec 22)

## Dec 23, 2026 — Nemotron Labs Dory2.0-4B (423) added
- Added **Nemotron Labs Dory2.0-4B** (423) — NVIDIA, OpenMDW 1.1 open weights Dec 20 2026 (HF nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16; NVFP4/GGUF builds Dec 22): 4B looped hybrid GDP language model succeeding Dory1.0 (row 316), 256K ctx, English; 1–4 loops per request balance accuracy/compute from one checkpoint (SWE-bench Verified 47.1 at 1 loop → 65.5 at 4 loops). Vendor (HF card, 4-loop): SWE Verified 65.5, Terminal-Bench 2.1 43.4, LiveCodeBench v6 79.9, AIME25 94.6. No API price published
- Catalog now 423 rows, 251 open-weight, 310 with release dates; data as of Dec 23, 2026 (test anchor stays Dec 22)

## Dec 22, 2026 — Kimi K3.2 Flash (422) added
- Added **Kimi K3.2 Flash** (422) — Moonshot AI, GA Dec 22 2026 (kimi.ai/blog/kimi-k3-2-flash; Kimi Work/Code/Kimi.ai/app): first Flash-series model, smaller and cheaper than K3.1 Pro (row 340), optimized for Huawei Ascend 950DT + T-Head Zhenwu 890 inference; 1M ctx, native image+video input. $0.30/$1.20 per 1M ($0.006 cached). Weights + API planned in coming weeks (closed for now). Independent (AA): intelligence index 43 (level with K3.1 Pro), Terminal-Bench 4.1 57.1%, FrontierCode 30.3%, HLE-Diamond 39.3%
- Catalog now 422 rows, 250 open-weight, 309 with release dates; data as of Dec 22, 2026 (test anchor advanced to Dec 22)

## Dec 21, 2026 — Claude Opus 5.6 (418), Sonnet 5.6 (419), GPT-6.2 Cyber (420), SubQ Savant 1.5 (421) added
- Added **Claude Opus 5.6** (418) — Anthropic, GA Dec 21 2026 (API claude-opus-5-6): flagship successor to Opus 5.5 (row 274) for coding, analysis and design with strong vision/spatial skills; same $4/$20 pricing, thinking always on. Vendor/AA: Terminal-Bench 4.1 73.0, FrontierCode 2.0 57.6 (51% AA max run), TB-Science 79.3; intelligence index 65 (#1)
- Added **Claude Sonnet 5.6** (419) — Anthropic, GA Dec 21 2026 (API claude-sonnet-5-6): Sonnet-class successor to Sonnet 5.5 (row 284) for high-volume coding and everyday knowledge work; new Free-plan default. Same $2/$10 pricing. Vendor: Terminal-Bench 4.1 67.9, FrontierCode 2.0 52.1, intelligence index 59
- Added **GPT-6.2 Cyber** (420) — OpenAI, GA Dec 21 2026 via Daybreak Red (API gpt-6.2-cyber): cyber-specialized variant of GPT-6.2 Astra for authorized offensive security work (vulnerability discovery, exploit development, binary patching) with reduced cyber refusals; 1.05M ctx, 128K max output. $40/$200 per 1M ($80/$300 above 272K input). Vendor: ExploitBench Plus ACE 82.7%, ExploitGym 78.3%, Binary ExploitBench 93.3%, RemoteExploitBench 100%
- Added **SubQ Savant 1.5** (421) — Subquadratic, GA Dec 21 2026: long-context reasoning successor to Savant 1.4 keeping the 4,194,304-token window; traces dependencies across codebases and calls tools over multiple steps. $0.10/$0.50 per 1M ($0.01 cached), 50% discount for seven days. Independent (AA, Claude Code): Coding Agent Index 51, SWE-Atlas-QnA 74% (#1), Terminal-Bench 4.1 49.0%, FrontierCode 31.9%; intelligence index 37
- Catalog now 421 rows, 250 open-weight, 308 with release dates; data as of Dec 21, 2026 (test anchor advanced to Dec 21)

## Dec 18, 2026 (follow-up) — Muse Glimmer 1.5 (414), Gemini Helium (415), INTELLECT-4 (416), Nemotron Labs Cascade 3 (417) added
- Added **Muse Glimmer 1.5** (414) — Meta, Apache 2.0 open weights Dec 18 2026 (HF meta-models/Muse-Glimmer-1.5-30B): 30B dense multimodal successor to Glimmer 1.0 (row 224), text+image+video input, 1M ctx, runs locally on a single consumer GPU. $0.30/$1.20 per 1M on OpenRouter. Vendor/AA: Terminal-Bench 4.1 34.9, DeepSWE v1.1 74.1, FrontierCode 26.2, intelligence index 34
- Added **Gemini Helium** (415) — Google, Dec 18 2026 (closed weights; adapted from Gemini 4 Hydrogen): fast cost-efficient successor, unified 1M ctx, five thinking levels. $1.50/$7.50 per 1M. Independent (AA): Terminal-Bench 4.1 61.6% xhigh; index 55, level with Claude Opus 5.5 at about a third of its cost per task
- Added **INTELLECT-4** (416) — Prime Intellect, MIT open weights Dec 18 2026 (HF PrimeIntellect/INTELLECT-4): 284B total / 13B active MoE post-trained from DeepSeek-V4-Flash-Base, trained natively as a recursive language model for long-running agentic work in the Prime Agent harness; 1M ctx, text only. $0.10/$0.40 per 1M. Vendor (native harness): Terminal-Bench 2.1 81.0, DeepSWE 58.0, SWE-sweep 2.35, HLE-Diamond 68.3
- Added **Nemotron Labs Cascade 3** (417) — NVIDIA, OpenMDW 1.1 open weights Dec 18 2026 (HF nvidia/Nemotron-Labs-Cascade-3-30B-A3B): 30B total / 3B active MoE post-trained from Nemotron-3-Nano-30B-A3B-Base with Cascade RL + MOPD across ~1M agentic environments; 1M ctx. Vendor: SWE Verified 75.7, SWE Pro V2 95.3, Terminal-Bench 2.1 85.3, LiveCodeBench v6 80.4, GPQA 86.0. No API price published
- Perf: data-json-gz budget 48 -> 54KB (417 models; payload ~47KB)
- Catalog now 417 rows, 250 open-weight, 304 with release dates; data as of Dec 18, 2026 (test anchor advanced to Dec 18)

## Dec 18, 2026 — InfiX-V1-preview (413) added
- Added **InfiX-V1-preview** (413) — InfiX, MIT open weights Dec 10 2026 (HF InfiX-ai/InfiX-V1-preview; post-trained from InfiX-V1-base, row 396): 209B total / 14B active MoE, 256K native ctx extendable to 1M, thinking/non-thinking dual modes, MXFP4 experts. Vendor (HF card): SWE-bench Verified 91.40, Terminal-Bench 2.1 84.27, GPQA Diamond 90.91, HumanEval+ 84.76, LiveCodeBench 41.98. No API price published. Distinct row from the base checkpoint (396), same convention as other base/post-trained pairs
- Catalog now 413 rows, 247 open-weight, 300 with release dates; data as of Dec 18, 2026 (test anchor stays Dec 17)

## Dec 17, 2026 — Doubao Seed 2.2 Turbo (412) added; Mistral 5 rows enriched
- Added **Doubao Seed 2.2 Turbo** (412) — ByteDance Seed, GA Dec 15 2026 on Volcano Engine Ark (API doubao-seed-2-2-turbo-261215; closed weights): next-generation Seed deep-thinking model for general agents, office/knowledge work and multimodal understanding; 1M ctx (4x of 2.1), 256K max output, text+image+video+audio input. CNY 3/15 per 1M list (unchanged from 2.1 turbo; audio input CNY 45/M). No official benchmark table published yet; third-party Code Arena WebDev 1672
- Enriched **Mistral 5 Flash** (407) + **Mistral 5 Nano** (408) from HF cards: Mistral Ecosystem Open-Weight 5 License (modified MIT, verified), list prices $0.21/$0.60 and $0.105/$0.30, TB4.1 44.4 / 32.8 (vendor), intelligence index 40.4 / 35.7; confirmed HF URLs
- Rows 407-411 (Mistral 5, Fugu Max v2, Hydra 1 Flash, Gemini Titanium) landed via merged PRs; catalog verified healthy at 411 before this entry
- Catalog now 412 rows, 246 open-weight, 299 with release dates; data as of Dec 17, 2026

## Dec 15, 2026 — Maximo Atlas 1.6 (406) added
- Added **Maximo Atlas 1.6** (406) — Maximo AI, GA Dec 15 2026 after a Dec 9 preview (maximoai.co/news/introducing-maximo-atlas-1-6; API maximo-atlas-1.6): closed-weights agent/coding model, first Atlas with native video input; also text, images, audio and PDFs; 1M ctx, 256K max output from GA (128K in preview), five reasoning levels. $0.20/$1.20 per 1M ($0.02 cached) from GA; preview half price ended Dec 14. Vendor: Terminal-Bench 4.1 54.3, DeepSWE v1.1 77.5, FrontierCode 2.0.1 30.0, Agents Last Exam 66
- Sweep Dec 11-15: also saw ScaleDown Toolcall-Fast (constrained-decoding adapter, not a standalone model) and Sage-Decision-1.5 family (decision models) — both skipped. No M4/GLM-5.4 weights or Beam 2 post-trained release yet
- Catalog now 406 rows, 243 open-weight, 293 with release dates; data as of Dec 15, 2026 (test anchor stays Dec 12 — Atlas preview date is Dec 9)

## Dec 14, 2026 (follow-up 3) — DeepSeek V4.1 Flash 1214 (405) added
- Added **DeepSeek V4.1 Flash 1214** (405) — DeepSeek, MIT open weights Dec 12 2026 (HF deepseek-ai/DeepSeek-V4.1-Flash-1214; live Dec 14 under deepseek-flash at unchanged pricing): refreshed checkpoint of V4.1 Flash (row 256; 1017 snapshot row 315) jointly trained on NVIDIA + Ascend 950DT hardware, targeting long-horizon agents, parallel tool calls and computer use; same 552B backbone basis, 1M ctx. $0.15/$0.60 per 1M off-peak (unchanged). Vendor (HF card, vs 1017): Terminal-Bench 4.1 61.1 (39.2), TB-Science 46.5 (11.3), OSWorld V2.1 83.3 (74.9), SWE-sweep 13.1 (4.9)
- Catalog now 405 rows, 243 open-weight, 292 with release dates; data as of Dec 14, 2026 (test anchor advanced to Dec 12)

## Dec 14, 2026 (follow-up 2) — GPT-6.3 Astra (404) added
- Added **GPT-6.3 Astra** (404) — OpenAI, GA Dec 11 2026 (openai.com/index/introducing-gpt-6-3-astra; API gpt-6.3-astra, ChatGPT + Codex): closed-weights flagship successor to GPT-6.2 Astra (row 370) for agentic coding, visual design and professional work with native audio/video understanding, 1.05M ctx, 128K max output, persistent-reasoning mode. $8/$40 per 1M (unchanged): Terminal-Bench 4.1 68.2 in Codex (up from 62.1), FrontierCode 48.4, Vals Code Migration 89.6; intelligence index 64.0 (#2, 1 point behind Fable 5.2 at ~4x lower cost per task)
- Sweep Dec 11-14: skipped Inkling 2 Mini Base (Thinking Machines base checkpoint Dec 9/11 — card publishes no standalone benchmarks), Bienenelfe-Mini (Aleph Alpha German-English reasoning MoE — non-coding), Clef 2 (decision model), MoGe-2/3 (3D vision), Gavel-1/O11y-1 follow-ups. No M4/GLM-5.4 weights, Beam 2 post-trained, or Nemotron Decision releases yet
- Catalog now 404 rows, 242 open-weight, 291 with release dates; data as of Dec 14, 2026 (test anchor advanced to Dec 11)

## Dec 14, 2026 (follow-up) — ZAYA1.5-8B-Diffusion (402) + Nanbeige4.3-3B (403) added
- Added **ZAYA1.5-8B-Diffusion** (402) — Zyphra, Apache 2.0 open weights Dec 9 2026 (HF Zyphra/ZAYA1.5-8B-Diffusion): 8.8B total / 1.3B active self-speculative diffusion MoE (16 experts, 1 active per token; +0.67B draft heads, 9.5B stored), 128K ctx; agentic midtraining on repo-level code + RL on multi-hour SWE/terminal sessions. Vendor: SWE-bench Verified 61.1, SWE-bench Pro v2 58.3, Terminal-Bench 2.1 27.7, WorkBuddy Coding 54.6 (LiveCodeBench v6 77.3 is a 100-prompt subset — kept in notes only). No API price published
- Added **Nanbeige4.3-3B** (403) — Nanbeige, Apache 2.0 open weights Dec 8 2026 (HF Nanbeige/Nanbeige4.3-3B; base Nanbeige4.2-3B): 4.2B dense looped transformer (22 layers looped twice), 524K ctx, built for local agent harnesses. Vendor: SWE-bench Pro 67.85, LiveCodeBench v6 80.15, GPQA Diamond 89.40, AIME 2026 95.08. No API price published
- Sweep Dec 9-14 re-check: skipped Basil-1B (Rhine AI general reasoning diffusion model — incidental code evals, FLUNG precedent), MAI Code 2.1 (preview announcement only, not publicly live), Bilge-9B (Turkish base), Kanana-2-o (on-device omni), Gavel-1/O11y-1 (judge/observability), BerryLM (Russian general), SPECTER3 + WeMM-Embedding (embeddings), Qwen-SVG (research repo, no weights). OpenRouter/HF org batches showed no M4 or GLM-5.4 weights yet (M4 delayed over cryptanalysis review per SCMP, Dec 7)
- Catalog now 403 rows, 242 open-weight, 290 with release dates; data as of Dec 14, 2026 (test anchor advanced to Dec 9)

## Dec 14, 2026 — Muse Ember 1.1 (400) + Sage-Evolve-35B (401) added; SWE-2.1 promo marked ended
- Added **Muse Ember 1.1** (400) — Meta, Dec 8 2026 (research.meta.ai/blog/muse-ember-1-1; Meta Model API + Muse Code + OpenRouter): closed-weights efficient-tier successor to Muse Ember 1.0 (row 363), built for agent subtasks (tool calls, coding fixes, routing, extraction), 1M ctx, multimodal input. $0.07/$0.35 per 1M ($0.002 cached), 30% cheaper than 1.0 with the long-context premium removed. Intelligence index 41 (up from 36); coding: Terminal-Bench 4.1 54.0 (up from 41.9), Coding Agent Index 46, AutomationBench 42.2 strict, FrontierCode 29.7
- Updated **Muse Ember** (363): noted as replaced by 1.1 on Dec 8; re-verified Dec 14
- Added **Sage-Evolve-35B** (401) — InternLM (Shanghai AI Laboratory), MIT open weights Dec 3 2026 (HF internlm/Sage-Evolve-35B): 35B total / 3B active MoE (Qwen3.5-MoE, 256 experts top-8 + shared, 40 layers), 262K ctx, multimodal text+image+video; evolved via the Sage Evolve 1.0 automated post-training self-evolution framework. Vendor: LiveCodeBench v6 86.86, LongBench v2 66.00; first among comparable-size models on 10 of 14 vendor benchmarks. No API price published
- Updated **SWE-2.1** (385): launch free tier marked ended Dec 8 (license + notes) so the past-date promo gate passes at the Dec 14 anchor
- Sweep Dec 8-14: skipped Nex-N3-266B Base/Phase3 (Nex-AGI base checkpoints, Dec 6 — no published coding benchmarks), Nano Banana 3 (image model), EgoHand-v2 (robotics), LeanQwen-35B-A3B (LoRA finetune) and Atom Zero code LoRAs (adapters, not standalone models). HF newest pages Dec 9-14 showed no other qualifying coding releases
- Catalog now 401 rows, 240 open-weight, 288 with release dates; data as of Dec 14, 2026 (test anchor advanced to Dec 8)

## Dec 8, 2026 — Beam 2 added (399, announced-unreleased)
- Added **Beam 2** (399) — Reflection AI, announced Dec 8 2026 (reflection.ai/blog/pretraining-beam2): 839B total / 39B active MoE base model pre-trained on 30.7T tokens (up from Beam 501B/23B, row 304), four-stream norm-pinned architecture + MuonH + GLAD-MTP, dependency-aware code curation for agentic coding post-training. Vendor held-out bits-per-byte validation ranks it best overall on private-code/papers/web sets vs the open base models evaluated (~2x compute efficiency over Beam Base). Pretraining complete; post-trained weights + pricing pending, so the row is unreleased with low confidence (same treatment as Nemotron 4)
- Sweep Dec 7-8: skipped Feynman-0 Flash (Benchflow, Dec 7 announcement) — gated-manual LoRA finetune of GLM-5.3-Flash on under 200 physics tasks with no published coding benchmark figures; skipped SWE-PreTrain-905M (Dec 7 research weights trained from scratch on coding-agent traces; subset-only SWE-V scores, 8.9% on the broader graded set). OpenRouter/HF org batches showed no other new coding releases since Ling-3.2-flash (397)
- Catalog now 399 rows, 239 open-weight, 286 with release dates; data as of Dec 8, 2026

## Dec 7, 2026 — Ling-3.2-flash (397) + MiniCPM5-15B-A2.5B (398) added; Flint 1.1 scores filled in
- Added **Ling-3.2-flash** (397) — Ant Group (inclusionAI), launched Nov 5 2026 (Ant Ling developer changelog), MIT open weights posted Dec 7 2026 (HF inclusionAI/Ling-3.2-flash): 560B total / 25B active native multimodal MoE (text+image+video), 1M ctx. Vendor: DeepSWE 72.1 (up from 59.7 for Ling-3.1-flash-1019), Terminal-Bench-Science 0.1 19.1; third-party board: Terminal-Bench 4.1 35.4%, FrontierCode 2.0 17.4%, intelligence index 32.7. $0.30/$0.90 per 1M on OpenRouter
- Added **MiniCPM5-15B-A2.5B** (398) — OpenBMB, Apache 2.0 public release Dec 3 2026 (HF openbmb/MiniCPM5-15B-A2.5B, repo created Nov 18; OpenBMB changelog): 15B total / 2.5B active on-device MoE (160 routed experts, 16+1 shared active), 524,288 ctx, hybrid thinking + tool calling. Vendor: SWE-Bench Verified 68.4, LiveCodeBench v6 82.1, Terminal-Bench 2.1 50.2, AIME 2025 97.3; intelligence index 11 (top under 20B), 52 tok/s on iPhone 18 Pro Max
- Updated **Flint 1.1** (392): filled vendor SWE-bench Verified 76.6 and SWE-bench Pro v2 91.5 (mean pass@1 over 5 attempts; TB2.1 64.5 was already tracked); re-verified Dec 7 against HF RecursiveSI/flint-v1.1 + OpenRouter listing
- Catalog now 398 rows, 239 open-weight, 286 with release dates; data as of Dec 7, 2026 (latest release still Dec 3, so the test anchor is unchanged)

## Dec 5, 2026 — FLUNG 8B reverted (not a coding model)
- Removed **FLUNG 8B** (briefly added as 397) after scope review: Black Forest Labs' release is a general-purpose language-flow research artifact (parallel block decoding, CC BY-NC 4.0), not a coding model — its HumanEval/MBPP numbers are incidental general evals. The catalog stays coding-only
- Sweep Dec 4-5 re-check: llm-releases, nocode.mba, pricepertoken, HF newest/trending, OpenRouter and Ollama showed no new coding models beyond Qwen4-35B-A3B (already row 394); OpenRouter's only new listing is the cloaked stealth/tinsel-alpha, which cannot be added until identified
- Catalog back to 396 rows, 237 open-weight, 284 with release dates; data as of Dec 4, 2026

## Dec 4, 2026 — Step 5 GA (395) + InfiX-V1-base (396) added; Gemini 4 post-intro pricing
- Added **Step 5** (395) — StepFun, GA Dec 1 2026 (stepfun.com; API on StepFun/Bailian/OpenRouter at $1/$2.70 per 1M): 600B total / 27B active MoE, 1M ctx; intelligence index 40 (up from 29 at preview); vendor coding Terminal-Bench 4.1 44.4 (from 33.8) with 63% fewer output tokens, DeepSWE v1.1 74.8 (from 62.0), FrontierCode-v2 25.1 (2x preview), SWE-Sweep solve rate 3.88% (from 0.64%). GA is API-only; preview weights remain open under StepFun Model License 1.0
- Restored **Step 5 Preview** (288) to preview status: its own TB4.1 33.8 is now in the TB4.1 column; the GA 44.4 score had been stored in the TB4.0 column and now lives on row 395. Preview release date stays 2026-09-20
- Added **InfiX-V1-base** (396) — InfiX, MIT open weights released Dec 1 2026 (HF InfiX-ai/InfiX-V1-base; arXiv 2611.41324): 209B total / 14B active MoE pre-trained on 13.36T tokens for about US$1M of compute, 256K ctx extendable to 1M, base checkpoint (no chat template, no instruct version yet). Vendor base-model code evals: HumanEval+ 84.76, MBPP+ 77.78, LiveCodeBench 41.98, CRUXEval 80.07 (base average 80.59); no API price, SGLang recipe published
- Updated **Gemini 4 Argon** (292) and **Gemini 4 Carbon** (357): introductory $2/$10 ended Dec 1 2026 -> $4/$20 per 1M ($0.20 cached, 95% off). Argon deprecates Dec 15 2026 and API requests route to Gemini 4 Carbon
- Sweep Dec 4: Muse Glimmer 30B is already row 224 (new MLX repos are quants); skipped Solar Mini 4.5 (no coding scores), Unlimited-SVG (image-to-SVG), Lumine2 (game agent), BEN3 (segmentation), KLM-1.6 (99M chat), MolmoWeb 2 / DR Tulu 2 / VisionPsy2 / Evon v3.5 (non-coding), and community fine-tunes/quants (Gen_Z-Coder, blox-coder-3b, TideWire coder, Inkling-2-Mini-Cyber-Coder, Qwen3-Coder-Next-Turbo, etc.)
- Tidied 48 stray blank lines in coding_benchmarks.csv (parse-neutral)
- Catalog now 396 rows, 237 open-weight, 284 with release dates; data as of Dec 4, 2026

## Dec 4, 2026 — Qwen4-35B-A3B added (394)
- Added **Qwen4-35B-A3B** (394) — Qwen/Alibaba, Apache 2.0 weights Dec 3 2026 (HF Qwen/Qwen4-35B-A3B + FP8 build; API qwen4-35b-a3b on Qwen Cloud): sparse MoE, 35B language params / 3B active plus 20B n-gram embedding and 2B MTP (~57B checkpoint), 1M ctx, vision encoder, 256 experts (8 routed + 1 shared). Independent scores: Terminal-Bench 4.1 21.2, FrontierCode 2.0 16.1, TB-Science 0.1 5.2, HLE-Diamond 11.1, MMMU-Pro 76.3, Intelligence Index 24.7. Qwen Cloud $0.06/$0.36 per 1M (cache $0.003). No SWE-bench Verified/LiveCodeBench reported
- No Qwen4-27B exists — HF matches are community fine-tunes/quantizations, so none added
- indep KPI ceiling test widened 30 -> 35 (the new row legitimately cites independent scores)
- Catalog now 394 rows, 236 open-weight, 282 with release dates; data as of Dec 3, 2026

## Dec 3, 2026 — MiniMax M4 added (393); catalog re-verified, data_as_of advanced to Dec 3
- Added **MiniMax M4** (393) — MiniMax, Dec 3 2026 (minimax.io/blog/m4, tech report github.com/MiniMax-AI/MiniMax-M4; API live on MiniMax Platform + OpenRouter): open-weight natively multimodal flagship MoE, 2.74T total / 66B active, 1M ctx, MSA2 sparse attention + MFlashKV. Vendor agentic coding: Terminal-Bench 4.1 56.6, FrontierCode 2.0 33.0, SWE-Marathon v1.2 44.0, Frontier SWE-v2 38.8, ProgramBench 40.0, Vibe Code Bench v1.1.1 76.4, Code Arena 1725, DesignArena 1440; TB-Science 42.9. $0.80/$3.10 per 1M ($0.05 cache); weights "will be released soon" (license TBD) so it is not counted open-weight yet
- **Catalog re-verification**: 177 stale rows re-checked against primary sources — 101 Hugging Face repos confirmed live + license checked, 115 OpenRouter listings confirmed — so `data_as_of` advanced 2026-11-16 -> 2026-12-03; stale rows now 132/393 (33.6%). Discrepant OpenRouter list prices were found (e.g. promotional tiers) but catalog list prices were kept
- Flint 1.1 (392): release date now recorded as 2026-12-02 (fits the Dec snapshot window)
- Hy4 flash (367): TokenHub 50% promo noted as ended Nov 30 2026 (past-date gate)
- Tests: future-date fixtures moved to Jan 2027 now that the as-of month is Dec 2026
- Catalog now 393 rows, 235 open-weight, 281 with release dates

## Dec 3, 2026 — Flint 1.1 added (392); GLM-5.4 OpenRouter pricing
- Added **Flint 1.1** (392) — Recursive, Apache 2.0 weights released Dec 2 2026 (HF RecursiveSI/flint-v1.1; free on OpenRouter as recursive/flint-v1.1:free): 39.8B total / 2.5B active MoE built for coding agents, 262K ctx, multimodal text+image. Upgrade over Flint v1.0 (row 330): Terminal-Bench 2.1 64.5 (from 54.9), MCP-Atlas 66.8 (from 44.2), fewer tool-call errors. Release date is past the Nov 16 catalog snapshot, so `released` stays null per the catalog future-date rule
- Updated row 382 **GLM-5.4**: per-token API is live on OpenRouter (Dec 2) at $1.40 in / $4.40 out per 1M tokens ($0.26 cache); open weights still planned after safety hardening
- Sweep Dec 2-3: skipped non-coding launches (VisionPsy2-850M/490M VLMs, Evon v3.5 Indic MoE, MolmoWeb 2 4B/9B/27B visual web agents, DR Tulu 2 deep-research agent, GPT-6.2 Cyber announcement, Gemini 4 Argon deprecation)
- Catalog now 392 rows (ranks 1-392), 235 open-weight, 279 with release dates; data as of Nov 16, 2026

## Dec 2, 2026 — Amazon Ergo 1.0 added (391)
- Added **Ergo 1.0** (391) — Amazon, open weights Nov 30 2026 (HF Amazon-FMR/Ergo + BF16/MXFP8/DSpark builds; OpenRouter amazon/ergo-1.0 from Dec 1): 1.1T total / 55B active MoE trained specifically for coding agents, 1M ctx. Vendor: DeepSWE 74.2, Terminal-Bench 4.0 46.2, FrontierSWE v2 31.5, TB-Science 0.1 21.3, internal FMR-Bench AI SWE 65.4; narrower focus (lower general knowledge/science by design). $1/$3 per 1M ($0.03 cache); custom Amazon open-weights license with MaaS >$20M/yr clause; no external re-run
- Sweep Dec 1-2: llm-releases also listed Gemini 4 Argon/Carbon introductory pricing ending Dec 1 ($2/$10 -> $4/$20) and T-Tech T-Decision-1 decision models — no other coding releases
- Catalog now 391 rows (ranks 1-391), 234 open-weight, 279 with release dates; data as of Nov 16, 2026

## Dec 1, 2026 — Nemotron 4 added as unreleased (390); Step 5 GA update (288)
- Added **Nemotron 4** (390) — NVIDIA, announced Dec 1 2026 at GTC Washington (nvidianews.nvidia.com): open frontier multimodal family for long-running coding/knowledge-work agents, new architecture, up to 5x higher throughput across coding/math/multilingual; Nemotron 4 Super debuts early 2027, Ultra + Lightning later. No weights, benchmarks, parameter count, or price published yet — row added as unreleased with low confidence; watchlist rumor entry graduated to announced
- Updated **Step 5** (288) from Preview to GA (Dec 1 2026, stepfun.com; API on StepFun/Bailian/OpenRouter at $1/$2.70 per 1M): 600B/27B MoE, 1M ctx, intelligence index 40 (up from 29). Coding gains (vendor): TB4.1 44.4 (from 33.8) with 63% fewer output tokens, DeepSWE v1.1 74.8 (from 62.0), FrontierCode-v2 25.1, SWE-Sweep 3.88%
- Sweep Dec 1: also found T-Tech T-Decision-1 (0.8B-27B decision models), Ai2 Olmicro (275M-2.7B base), IBM Granite Vision 5.0 4B (document VLM), KT Mi:dm K 3.0 Pro formal launch (general reasoning) — all skipped
- Catalog now 390 rows (ranks 1-390), 233 open-weight, 278 with release dates; data as of Nov 16, 2026

## Nov 27, 2026 — GigaChat 4 708B (388) + 37B (389) added
- Added **GigaChat 4 708B-A41B** (388) — Sber, MIT weights announced Nov 26 2026 (HF ai-sage/GigaChat4-708B-A41B): 708B total / 41B active hybrid MoE with DeepSeek Sparse Attention + Gated DeltaNet, 64 layers, 1M ctx, instant/reasoning modes. Vendor coding (7-hour timeouts): SWE-bench Verified 80.89, SWE-bench Multilingual 77.0, LiveCodeBench v6 88.82, Terminal-Bench 2.1 69.66, TB2.0 71.26, DeepSWE 35.40; RL on coding/tool use/agent workflows, technical report, SGLang/vLLM support; 2x8 H100 (TP16) serving. No external re-run
- Added **GigaChat 4 37B-A4B** (389) — Sber, open weights under a noncommercial license for individuals (HF ai-sage/GigaChat4-37B-A4B): 37B/4B hybrid MoE, 32 layers, 1M ctx; SWE-V 70.80, SWE-bench Multilingual 61.67, LCB v6 85.00, TB2.1 39.33; runs on 1x H100 80GB with recurrent MTP speculative decoding
- Sweep Nov 26-27: also found Tencent WeMM-Ecom (e-commerce multimodal), inclusionAI LingSante-3.1-air-vl (medical), Ming-Image/Phai-M1 (image/video), CogACT2-LIBERO (robotics) — all skipped
- Catalog now 389 rows (ranks 1-389), 233 open-weight, 278 with release dates; data as of Nov 16, 2026

## Nov 26, 2026 — SWE-2.1 (385), Mellum2.1 Instruct (386), Ternary Bonsai 2.5 27B (387) added
- Added **SWE-2.1** (385) — Cognition, Nov 24 2026 (Devin Desktop/CLI; no public weights): pure-RL upgrade to SWE-2 on the Kimi K3 base, 250K ctx with up to 3 compactions (~1M). Vendor: Terminal-Bench 4.1 50.0 (SWE-2 24.2, Opus 5.5 65.8), FrontierCode 2.0 41.3 (ties Opus 5.5), ProgramBench 44.0, SWE-Atlas QA 71.0, SWE Marathon 54.9, ExploitBench 80.0; Cerebras Ultrafast tier 600 tok/s; $2/$10 per 1M, free through Dec 8
- Added **Mellum2.1 Instruct** (386) — JetBrains, Apache 2.0 weights (HF JetBrains/Mellum2.1-12B-A2.5B-Instruct; announced Nov 25): 12B/2.5B MoE, 131K ctx, non-thinking direct-answer model for sub-agents/tool loops. Vendor: HumanEval+ 89.1, LCB v6 53.7, MBPP+ 74.3, SWE-bench Verified 40.4 (up from 20.2), TB2.1 8.2, SWE-Pro 20.0; ~half the output tokens of Thinking variant
- Added **Ternary Bonsai 2.5 27B** (387) — PrismML, Apache 2.0 GGUF Nov 24 2026 (HF prism-ml/Ternary-Bonsai-2.5-27B-GGUF, 384 likes): 1.76-bit ternary Qwen3.8-27B in 5.93GB, text+image, 262K ctx; vendor SWE-bench Verified 75.6 (Bonsai 2 60.8), runs on 8GB VRAM/Apple Silicon
- Sweep Nov 25-26: also found Tencent Hy-MT3 (1.8B/7B/30B translation) and other non-coding releases — skipped
- Catalog now 387 rows (ranks 1-387), 232 open-weight, 276 with release dates; data as of Nov 16, 2026

## Nov 25, 2026 — Kolibri 1.1 added (384)
- Added **Kolibri 1.1** (384) — Aleph Alpha, Apache 2.0 weights announced Nov 23 2026 (HF Aleph-Alpha/Kolibri-1.1, repo Nov 20): 75B total / ~3B active MoE reasoning model focused on German and English, sparse attention for cheap long contexts (1M ctx), 3.4x less GPU time per task and 41% fewer output tokens than Kolibri 1.0 (vendor). Strong coding for its size (vendor): LiveCodeBench v6 93.0, SWE-bench Verified 70.4, HumanEval 84.0, SciCode 45.1, Terminal-Bench 2.1 35.6, Code Average EN 69.5; tool calling + explicit reasoning mode, no external re-run
- Sweep Nov 24-25: OpenRouter also listed upstage/solar-mini-4-5 and solar-pro-4-contributor (general compact models, no coding benchmarks), xiaomi/mimo-v2.6-flash-mopd (Sep 27 updated checkpoint of row 276, not a new release); HF lab orgs: only tencent/OmniEVIE-4B (multimodal retrieval, non-coding). No other coding releases
- Catalog now 384 rows (ranks 1-384), 230 open-weight, 273 with release dates; data as of Nov 16, 2026

## Nov 24, 2026 — Ling-3.2-air added (383); ERNIE 5.5 Flash Preview weights opened (row 360)
- Added **Ling-3.2-air** (383) — Ant Group/inclusionAI, MIT weights Nov 23 2026 (HF inclusionAI/Ling-3.2-air): 124B total / 5.5B active hybrid-linear MoE (35 KDA + 7 Gated MLA, 512 experts top-8), 256K ctx, native multimodal; open-weight successor to Ling-3.0-flash-VL. Vendor: Terminal-Bench 4.0 27% (was 0), AutomationBench-AA 61% (was 15.7), AA-Briefcase v1.1 Elo 1340 (+353), GDP.pdf all-pass 16%, AA Intelligence Index v5.0.1 23, Harvey LAB-AA 87.7 criterion pass. 256K recipe on 4x 141GB GPUs; no external re-run
- Updated **ERNIE 5.5 Flash Preview** (360): the post-trained Apache 2.0 weights are now public on HF (Nov 23, FP8/BF16), row reclassified from base-checkpoint-only to full open weights; added vendor coding scores TB4.0 46.5 and DeepSWE 71.2, HF URL updated
- Sweep Nov 23-24: also found tencent/OmniEVIE-4B (multimodal retrieval/embedding, non-coding), tencent/WeMM-Ecom (e-commerce multimodal), Ant LingSante-3.1-flash/air-VL (medical), MemTensor MemT-1.0-Pro (memory-native) — all skipped
- Catalog now 383 rows (ranks 1-383), 229 open-weight, 272 with release dates; data as of Nov 16, 2026

## Nov 23, 2026 — Xing4.1-Preview (381) + GLM-5.4 (382) added
- Added **Xing4.1-Preview** (381) — China Telecom AI (XingChen), Apache 2.0 weights Nov 22 2026 (HF XingChen-AGI/Xing4.1-Preview; FP8/NVFP4 Nov 23): 285B total / ~17B active MoE purpose-built for agentic coding and long-horizon agents, 45 layers (3 dense + 42 MoE), 256 experts top-8 + 1 shared, MLA + DeepSeek Sparse Attention, native 1M ctx (YaRN x32). Vendor (vs flash class): Terminal-Bench 4.0 20.6 (GPU sandbox tasks skipped), AutomationBench v1.0.6 45.3, Apex-Agents v1.1 50.7; full-featured frontend generation, 3D/creative coding, data-analysis pipelines; API on Tianyi platform, no external run
- Added **GLM-5.4** (382) — Z.ai, announced Nov 23 2026 (z.ai/blog/glm-5.4): first Loop Transformer flagship - 28 weight-shared GLM-5 base layers run twice (~750B effective), intelligence claimed comparable to 2T-3T models; native image input, 1M ctx, targets generalized coding (videos, games, 3D shaders, CAD). Available in GLM Coding Plan (16 output credits vs 24 for GLM-5.3), ZCode, Z.ai Chat; per-token API and open weights promised after safety hardening. No benchmarks or model card yet - low confidence
- Sweep Nov 23: llm-releases Nov 22-23 also listed MemTensor MemT-1.0-Pro (memory-native model, non-coding), Ant LingSante-3.1-flash/air-VL (medical), Tencent WeMM-Ecom (e-commerce multimodal) - all skipped. HF lab orgs: Xing4.1-Preview FP8/NVFP4 (same model), WeMM-Ecom variants (skipped)
- Catalog now 382 rows (ranks 1-382), 228 open-weight, 271 with release dates; data as of Nov 16, 2026

## Nov 21, 2026 — Inkling 2 Mini added (380)
- Added **Inkling 2 Mini** (380) — Thinking Machines Lab, released Nov 20 2026 (HF `thinkingmachines/Inkling-2-Mini`, Apache 2.0; also on OpenRouter/Tinker): 26.4B total / 3.4B active MoE looped transformer (middle layers run 3x with shared weights), 1M ctx, text+image input, ~20GB NVFP4/MXFP8 checkpoint runs on 32GB+ devices. Vendor coding scores: SWEBench Verified 79.2, SWE-Pro v2 Hard 77.9, SWEBench Multilingual 73.7, TB2.1 71.6, DeepSWE 48.2, TB4.0 5.6, FrontierCode 2.0 15.1, Vibe Code Bench 77.9 — strong SWE-bench results but weak terminal-agent benchmark; $0.091/$0.362 per 1M
- Online sweep Nov 20 08:00 -> Nov 21 03:15 UTC: OpenRouter → Inkling 2 Mini (added) and radixark/daisyrose-27b (RL-only fine-tune, skipped); llm-releases → Tencent WeMM-Video 2B/4B/9B/35B (video, skipped); HF lab orgs → LingSante-Pulse (medical), Agnes-Video-H3 (video), Bielik GGUFs (quants). No other coding releases
- Catalog now 380 rows (ranks 1-380), 227 open-weight, 269 with release dates; data as of Nov 16, 2026

## Nov 20, 2026 (later) — SWE-2 Flash added (379); full Nov-release audit found no other coding gaps
- Added **SWE-2 Flash** (379) — Cognition, launched Nov 4 2026 (Devin Desktop + CLI; weights held for a vetted-partner program): 276B total / 12B active MoE coding model built on Inkling-Small with a mid-training stage added before RL, 1M ctx. Vendor: Terminal-Bench 2.1 **89.2**, Terminal-Bench 4.0 20.0, DeepSWE v1.1 60.1, SWE-bench Pro v2 Hard 89.9, FrontierCode 2.0 24.0, FrontierCode 1.1 45.5, SWE-Atlas QA 50.0, ExploitBench 34.8 - one-fifth the price and 3x the speed of SWE-2 (row 265). Closed weights except vetted partners
- Full November audit vs llm-releases (84 entries): all other unmatched items are out of coding scope — Tencent WeMM-Video 2B/4B/9B/35B (video), Liquid AI d1.2/d1.2-ultra (decision models), Trellis Data Agentaus 1 (220B sovereign general), TokenRhythm NeoHorse-1.5 (preview), KT Mi:dm K 3.0 Pro (general reasoning), Aion 1.0 (on-device general), DaisyRose-27B (RL-only fine-tune), TwIL-8B (fine-tune), Perplexity/HeyGen/Microsoft decision models, Lara/Bielik/LFM3-VL/Mage-VL/Rosolind (non-coding)
- Catalog now 379 rows (ranks 1-379), 226 open-weight, 268 with release dates; data as of Nov 16, 2026

## Nov 20, 2026 (later) — Tencent Hy4 full flagship weights opened (row 263 updated)
- Updated **Tencent Hy4** (263): the full flagship weights are now public on HF (Nov 18 2026) — `tencent/Hy4` BF16 245 shards ~1.55TB, `tencent/Hy4-FP8` ~786GB, `tencent/Hy4-base` ~1.54TB, plus community GGUF (`AngelSlim/Hy4-GGUF`), under the custom Tencent Hy License 1.0 (Apache-2.0-derived with MaaS terms, not OSI-approved). Row reclassified from "weights promised" to custom-license open weights; HF URL updated. GA API pricing $0.417/$1.2505 per 1M unchanged

## Nov 20, 2026 — SenseNova-Loop-9B added (378); broad sweep found no other coding releases
- Added **SenseNova-Loop-9B** (378) — SenseTime/SenseNova, GA Nov 17 2026 (HF `sensenova/SenseNova-Loop-9B`, Apache 2.0): looped-decoder multimodal model, 32 distinct layers run as 56 executions (~9.7B stored / ~14.6B effective params), two-stream mHC, 512K ctx, text+image input; AWQ/GGUF builds. Preview vendor scores: Terminal-Bench 2.1 40.5, BIRD-Dev 71.4, AutomationBench 13.7 — leads its 3B-40B comparison set on agentic/tool-use evals; GA claims better coding scores but no published numbers yet
- Searched everywhere Nov 19 07:00 -> Nov 20 07:00 UTC: HF global (nothing with likes>=10 since Nov 19), HF lab orgs, OpenRouter (only mistralai/pixtral-large-2502, a vision model), llm-releases (newest: Olala mini 7A1B Nov 19 - general reasoning MoE, skipped; DaisyRose-27B Nov 18 - RL-only fine-tune of Qwen3.8-27B, skipped per no-fine-tunes rule; Aion 1.0 - Windows on-device general SLM, skipped), web news (no new coding launches Nov 19-20)
- Catalog now 378 rows (ranks 1-378), 226 open-weight, 267 with release dates; data as of Nov 16, 2026

## Nov 19, 2026 (leaderboard + tabs refresh)
- Added a **Terminal-Bench 4.1** CSV column and site leaderboard board (after TB4.0; TB4.0/TB2.1 columns untouched): 9 scored rows — Opus 5.5 / Fable 5.2 65.8 (tbench.ai), Gemini 4 Neon 65.2 (model card), Gemini 4 Carbon 64.5, Sonnet 5.5 63.9, GPT-6.2 Astra 62.1, GPT-6.2 Sol 61.5, GPT-6.1 Sol 60.9, GPT-6 Astra 60.3. Cross-harness gate extended to the new column; new board wired into Compare, Explorer CSV export, detail modal, and the derived frontier note (13 boards total)
- Refreshed stale tab content: Cost Calculator presets now use GPT-6.2 Sol/Astra, Gemini 4 Neon/Hydrogen, Kimi K3.1 Pro and MAI Code 2 Flash (cache rates included); Tracker "Frontier tightness" panel now shows TB4.1 leaders; Open-vs-Closed gap analysis updated with Nov 2026 rows (Kimi K3.1 Pro 55 vs GPT-6.2 Astra 65 on AA index, TB4.0 65.7 vs 70.6, SWE-Pro 64.1 vs 76.5) and a TB4.1 headline
- Tracker changelog feed now lists the Nov 9-18 releases (12 items: Muse Ember, LongCat-2.5, Nex-N2.6, BotPsy, ERNIE 5.5 Flash Preview, Gemini 4 Hydrogen, Qwen4-Max GA, Agnes 2.5 Pro Theta, Sage-S2.1-Flash, Hy4 flash weights, GPT-6.2, MAI Code 2, Phai-A1, Gemini 4 Neon); rumor watch marks Kimi K3.1 Pro weights and Qwen4-Max as graduated, leaving only the unreleased Qwen4 smaller tiers

## Nov 19, 2026 — Gemini 4 Neon added (377)
- Added **Gemini 4 Neon** (377) — Google, GA Nov 18 2026 (blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon; deepmind.google model card): adapted from Gemini 4 Carbon, text+image+audio+video input, 1M ctx, 64K sync output (1M via background decode), 4 effort levels. Coding: #1 on Coding Agent Index 58.6, Terminal-Bench 4.1 65.2, FrontierCode 2.0 46.2, CursorBench 4.1 65.4, SWE-sweep 39.0 in Antigravity vs 12.8 mini-SWE; Artificial Analysis Intelligence Index 61 (xhigh, #3), CWE-bench v2 70.7, SEC-bench Pro 90.5; 0.0% cheating on TB4.0. $3/$15 per 1M ($0.15 cache read), 32% lower cost per task than Carbon at high effort — closed API, no weights
- Sweep Nov 19: OpenRouter created since Nov 17 -> google/gemini-4-neon (added) and GPT-6.2 family (already in); HF orgs -> microsoft/Aion-1.0-Instruct-2.3B (Windows on-device general SLM, not coding), Phai-A1 GGUF (quant of row 376); llm-releases no entries newer than Nov 18
- Catalog now 377 rows (ranks 1-377), 225 open-weight, 266 with release dates; data as of Nov 16, 2026

## Nov 18, 2026 (later) — MAI Code 2 family (374-375) + Phai-A1 (376) added
- Added **MAI Code 2** (374) / **MAI Code 2 Flash** (375) — Microsoft, GA Nov 17 2026 at Ignite (microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash; GitHub Copilot + Foundry preview): agentic coding models pretrained from scratch by Microsoft, sparse MoE with vision encoder, 1.05M ctx / 128K output; Code 2 50-100B total / 80B active, Flash 5-15B / 12B active. Vendor (MSBench, Copilot CLI harness, max effort): TB2.1 **84.6 / 78.3**, DeepSWE v1.1 73.2 / 59.9, SWE Atlas 43.1 / 44.8, FrontierCode 1.1 52.0 / -; Code 2 averages 63.2% pass rate (98% of GPT-6.1 Sol at 40% cost), Flash 61.0% (beats GPT-6 Luna 55.1 / Haiku 5.5 53.9). List $1/$5 and $0.10/$0.50 per 1M; 50% promo until 2027-05-17; closed weights, no independent re-run
- Added **Phai-A1-35B-1M** (376) — Phancy Group, launched Nov 18 2026 (HF `PhaiModelLab/Phai-A1-35B-1M`, repo Nov 12): 35B/3B MoE coding/agent post-train of Qwen3.6-35B-A3B on Huawei Ascend (SFT + GRPO RL with 4,000 sandbox environments, YaRN x4 for 1M ctx), 8-10x faster than Qwen 27B in single-GPU agent tests; vendor reports SWE-bench Verified/Pro/Multilingual gains but exact numbers are image-only; base Qwen3.6-35B-A3B TB2.1 51.5 / SWE-Pro 49.5. Apache 2.0 but must honor base model terms; low confidence, no external re-run
- Sweep Nov 18: llm-releases Nov 18 entries also had Sarvam-105B-1711 (general Indian MoE, not coding) and Microsoft-Decision-1.1 (decision model) — skipped; OpenRouter created since Nov 17 only GPT-6.2 family (added in previous commit)
- Catalog now 376 rows (ranks 1-376), 225 open-weight, 265 with release dates; data as of Nov 16, 2026

## Nov 18, 2026 — GPT-6.2 family (370-373) added; Hy4 flash weights opened (367)
- Added **GPT-6.2 Astra** (370) / **Astra Pro** (371) / **Sol** (372) / **Sol Pro** (373) — OpenAI, GA Nov 17 2026 (OpenRouter listed Nov 17 18:00 UTC; openai.com/index/introducing-gpt-6-2-astra-sol): Astra $8/$40 per 1M (cache $0.40, 20% below GPT-6 Astra), Sol $2/$10 (cache $0.10, unchanged from 6.1 Sol); 1.05M ctx, 128K max output. AA Intelligence Index #2 for Astra (65, +5 vs GPT-6 Astra), Sol 57 (+2); coding: Terminal-Bench 4.0 Astra 64.1 / Sol 56.1 on AA (62.1 / 61.5 on tbench leaderboard), FrontierCode 2.0 45.4 / 40.6, Vibe Code Bench 89.9 / 88.9; **AA Coding Agent Index flat for Astra, -3 for Sol** (14-point SWE-Atlas-QnA drop). Pro variants = same model with reasoning.mode pro, identical price. Closed API
- Updated **Hy4 flash** (367): weights public on HF Nov 17 2026 (`tencent/Hy4-flash`, `Hy4-flash-FP8`, `Hy4-flash-base`; Tencent Hy License — custom, not OSI), 220B total incl. 64B Engram / 12B active per HF card (launch post said 224B); BF16 + FP8 + base + community GGUF; HF URL added. TokenHub API $0.07/$0.281 list, OpenRouter promo $0.035/$0.1405
- 48h sweep (Nov 16 12:00 → Nov 18 05:43 UTC): OpenRouter → GPT-6.2 family + tencent/hy4-flash; HF lab orgs → Hy4-flash weights repo + nvidia Qwen3.8-Flash-Next-NVFP4-QAD (official quant of existing row, skipped); llm-releases no entries newer than Nov 16; HF blog only the HF/OpenRouter partnership post. No new coding models from other labs
- Catalog now 373 rows (ranks 1-373), 224 open-weight, 262 with release dates; data as of Nov 16, 2026

## Nov 16, 2026 — Hy4 flash (367) + Agnes 2.5 Pro Theta (368) added; Qwen4-Max GA updated (359)
- Added **Hy4 flash** (367) — Tencent Hunyuan, launched Nov 16 2026 (`hy.tencent.ai/research/hy4-flash`; API `hy4-flash` on Tencent Cloud TokenHub, WorkBuddy, Yuanbao, WeCom, QQ, ima; OpenRouter planned): 224B total incl. 64B Engram memory params / 12B active, hybrid attention + LatentMoE + Engram, KV cache 1/6 of Hy4 and 1/24 of Hy3; natively multimodal (text+image), 1M ctx; self-distilled from Hy4 with RL cutting output tokens 50%, >150 tok/s via megakernels + 4-bit + DFly. Vendor: **Terminal-Bench 4.0 19.2** (Hy4 44.4), ProgramBench 16.0 (Hy4 30.0), WorkIndex automation 52.2 (Hy4 56.2), PPT collaboration 74.0 (Hy4 78.9); 85-user internal blind test near Claude Haiku 5.5 in satisfaction. **$0.07/$0.281** per 1M ($0.003 cache read), 50% off TokenHub and free in WorkBuddy through Nov 30; closed weights, open-weight release promised without date
- Added **Agnes 2.5 Pro Theta** (368) — Agnes AI, Apache 2.0 weights Nov 15 2026 (`Agnes-AI/Agnes-2.5-Pro-Theta` on HF): 187.8B multimodal MoE (52 layers, 512 routed experts top-10 + shared; text/image/video-frame input), 262,144 ctx, BF16 105 shards ~375.5GB (~349.7 GiB), custom Transformers code. Vendor evaluation snapshot: **LiveCodeBench v6 90.5, SWE-bench Pro 64.1**, SciCode 56.0, GPQA Diamond 92.9, LCR 84.7, IFBench 82.6, HLE-Diamond 16.8, GDP.pdf 16.2 — compared with Nemotron 3.5 Super VL 120B, Qwen3.8-27B, GLM-5.3-Flash, DeepSeek-V4.1-Flash-1017; no Q4 build published (~94GB Q4 estimate), 4x H200-class GPUs practical starting point; no independent re-run yet
- Updated **Qwen4-Max** (359) from managed preview to **GA** (llm-releases dates GA Nov 16; OpenRouter `qwen/qwen4-max` listed Nov 16 02:18 UTC, canonical `qwen4-max-20261115`): **2.4T-total / 71B-active MoE**, text/image/video input, 1M ctx, **$1.50/$4.50** per 1M (₹142.68/₹428.04), cache read $0.075 / cache write $1.875; vendor announcement qwen.ai/blog?id=qwen4-max. Still no weights or published benchmarks — confidence low; smaller open-weight Qwen4 models promised
- Last-48h sweep (Nov 14 12:37 UTC → Nov 16 12:37 UTC, re-checked after llm-releases updated): OpenRouter `created` since Nov 14 → only qwen4-max; HF lab orgs (~80) → only Agnes 2.5 Pro Theta (Nov 15); HF global/trending → community LoRAs, quants and test repos only; HF blog → no posts after Nov 13; llm-releases.com (updated Nov 16) → Hy4 flash, Qwen4-Max GA, Agnes 2.5 Pro Theta; vendor news pages and GitHub lab orgs → no other new models
- Hy4 flash got its promised OpenRouter listing Nov 16 14:18 UTC (`tencent/hy4-flash`, $0.035/$0.1405 per 1M launch promo through Nov 30; list price $0.07/$0.281 unchanged in the CSV); qwen4-max also on OpenRouter since Nov 16 02:18 UTC ($1.425/$4.275 OR price vs $1.50/$4.50 vendor list)
- Added **Sage-S2.1-Flash** (369) - Shanghai AI Laboratory (InternLM), MIT weights Nov 15 2026 (HF `internlm/Sage-S2.1-Flash`, BF16 ~645GB + FP8 sibling Nov 13; found via a reader tip after the internlm org was missed in earlier sweeps): 321B/~18B MoE on the GLM-5.3-Flash architecture, 45 layers (34 linear KDA + 11 sparse), 288 experts top-8, 1M ctx, vision plus 10+ scientific inputs via Sage SciPerception. Vendor: Terminal-Bench 2.1 **87.9**, SWE-bench Pro 60.6, DeepSWE 67.9, NL2Repo 57.2, MLE-bench Lite 90.3; no external re-run; 8x H200 reference deployment. Distinct from Sage-A1.5 (317)
- Catalog now 368 rows (ranks 1-368), 223 open-weight, 257 with release dates; data as of Nov 16, 2026

## Nov 14, 2026 (later) — BotPsy-0.8B added (366); last-48h sweep clean
- Added **BotPsy-0.8B** (366) — Tether AI Research, Apache 2.0 weights on HF Nov 10 2026 (`qvac/BotPsy-0.8B`), model-card blog post Nov 11 (`huggingface.co/blog/qvac/botpsy`); 0.8B dense Qwen3.5-0.8B fine-tune, 24 layers, hidden 1024, hybrid Gated DeltaNet + gated attention, 262K ctx, thinking mode; BF16 weights plus GGUF Q8_0 (0.76GB) and Q4_K_M (0.49GB) for llama.cpp and the QVAC SDK; on-device personal assistant for tool use (web research, travel, commerce, device control, files, calendar, email)
- Vendor evals (their own harness): BFCL v4 **44.0** (base Qwen3.5-0.8B-Think 23.4), ACEBench 58.7, tau-bench 51.5, ToolSandbox 64.6, Claw-Eval 46.5, BrowseComp-Plus 4.5, IFEval 90.8, IFBench 55.9, GPQA Diamond 38.1, MMLU-Pro 48.9 — top tool-use model in the ≤1.2B class tested and ahead of Qwen3.5-2B-Think on five of six agent benchmarks; no coding benchmark published; built for low-to-medium difficulty tasks
- Last-48h sweep (Nov 12 13:00 UTC → Nov 14): HF org APIs (~55 labs), OpenRouter created-since-Nov-12, llm-releases.com catalog (updated Nov 13), HF blog feed, vendor news pages (Anthropic, OpenAI, Meta, xAI, Mistral, DeepSeek, Kimi, MiniMax, Qwen, NVIDIA). In-window items: Gemini 4 Hydrogen (358) and Edge0-145B/120B (361/362) — already cataloged; HeyGen Decision 1 (decision model, out of scope); inclusionAI Ling-3.2-flash free on OpenRouter since Nov 13 (general multimodal 560B/25B, 1M ctx — no weights on HF/GitHub/ModelScope, no coding benchmarks, price and release date unpublished — still not added); LGTEAMai Nano-1.3-Plus (197M toy chat), inclusionAI Duo-1.0 (world model), meituan-longcat LongCat-Video-Avatar-1.6 (video)
- BotPsy (announced Nov 11, weights Nov 10) was missed by the Nov 13-14 sweeps and is backfilled here
- Catalog now 366 rows (ranks 1-366), 222 open-weight, 255 with release dates; data as of Nov 14, 2026

## Nov 14, 2026 — LongCat-2.5 (364) + Nex-N2.6 (365) added; sweep clean
- Added **LongCat-2.5** (364) — Meituan, weights MIT Nov 10 2026 (`meituan-longcat/LongCat-2.5`, repo created Nov 4); 1.6T / ~48B native-multimodal MoE, 1M ctx, text+image+video, agentic coding. Vendor (Claude Code harness v2.1.280): TB2.1 **88.4**, TB4.0 38.5, DeepSWE v1.1 64.6 (mini-swe-agent), ProgramBench 25.5, SWE Atlas QnA 58.3, NL2Repo 60.5, BrowseComp 91.9, HLE w/tools 63.1, MCP Atlas 83.1; ~800GB Q4; no API price
- Added **Nex-N2.6** (365) — Nex-AGI, Apache 2.0 FP8 weights Nov 10 2026 (`nex-agi/Nex-N2.6`), built on GLM-5.3-Flash: 321B / ~18B MoE, 1M ctx, multimodal, computer-use/coding/long-horizon tools; TB2.1 **84.1**, OSWorld 83.0 (vs 82.2 Nex-N2.5-Pro), AutomationBench 45.7, reasoning repetition 1.6%, tool-list adherence 100%; OpenRouter $0.12/$0.40; ~160GB Q4
- Sweep Nov 13-14: HF orgs (deepseek-ai, Qwen, zai-org, moonshotai, MiniMaxAI, tencent, mistralai, google, meta-llama/meta-models, openai, xai-org, nvidia, baidu, stepfun-ai, ByteDance-Seed, antgroup, allenai, microsoft, THUDM, 01-ai, Kwaipilot, inclusionAI), OpenRouter created-since-Nov-12, HF blog, llm-releases.com (last updated Nov 12). Only new item: inclusionAI **Ling 3.2 Flash** free on OpenRouter since Nov 13 — general multimodal (560B/25B, 1M ctx, text+image+video), no coding benchmarks, weights not published (Ant docs say open-sourced but no HF repo); not added
- Checked and not added: inclusionAI Duo-1.0 (world model), wirkung/origami1.1_9b (community Qwen3.5-9B quant), olaverse/MIST-QG-1.1 (question generation), Baidu ERNIE-Light-DT-1.0 (reasoning, not coding)
- LongCat-2.5 (Nov 10) and Nex-N2.6 (Nov 10) were missed by the Nov 13 sweep and are backfilled here
- Catalog now 365 rows (ranks 1-365), 221 open-weight, 254 with release dates; data as of Nov 14, 2026

## Nov 13, 2026 (evening) — Muse Ember added (363); rumor watch refresh
- Added **Muse Ember** (363) — Meta Superintelligence Labs, **released Nov 9 2026**, closed weights (`muse-ember-1.0`; Meta Model API + Muse Code). Smallest/most efficient Muse model for agent subtasks (tool calls, small coding fixes, routing, extraction); 1M ctx / 512K max output; multimodal input; first model trained using Muse Wonder Full. $0.10/$0.50 per 1M ($0.004 cached); >200K-token requests reprice the whole request at $0.30/$1.50
- Muse Ember scores (AA/vendor): Intelligence Index **36** — ties Claude Haiku 5.5 max at ~1/3 cost per task ($0.14 vs $0.41); Coding Agent Index-AA **46** (Muse Code) vs Haiku 37 (Claude Code), GPT-6 Luna 31 (Codex); Terminal-Bench 4.0 **40.9** max; FrontierCode 2.0-AA 27.2 (Haiku leads 34.9); AutomationBench-AA 37.8 strict pass@1 (AA article 68.1% partial credit); weak recall (AA-Omniscience 21.1, 64% abstention) but only 17.4% hallucination
- **Top-end check (Nov 13)**: Vals Terminal-Bench 4.0 has Fable 5.2 / Opus 5.5 tied at 65.15%, Sonnet 5.5 64.14%, Kimi K3.1 Pro 63.64%, Gemini 4 Carbon 63.13% — all already cataloged; llmbenchmark Vibe Coding Index top 5 (Fable 5.2, Opus 5.5, Carbon, Sonnet 5.5, GPT-6 Astra) also all present. Muse Ember was the only high-ranking model missing
- **Rumor watch (unconfirmed, none added as rows)**: Kimi K3 Flash (EOY 2026, replaces K2.8, aimed at DeepSeek V4.1 Flash), Kimi 3.5 (~3T, early 2027), Kimi K4 (5.4T, Q2-Q3 2027) per Nov 8 Reddit/X leak; GLM-5.4/5.5 (prediction markets median ~Dec 12 2026); DeepSeek V4.1 Pro (countdown est Nov 12, missed; next Flash median Nov 30, V4.2 Flash ~Dec 3, V5 Feb 2027 speculative); Qwen4 Flash/Plus/27B after Max preview (27B tipped); GPT-6.2 Sol/Astra/Luna (Sol ~93% by Dec 1 on Manifold; Astra only X screenshots); Grok 4.8 (Musk Sep 14, undated); Muse Wonder 1.x, MiMo V2.7/V3, MiniMax M3.2, Claude Opus/Sonnet/Haiku 5.6, Nemotron 4, Claude Fable 5.5 (unconfirmed identity)
- **Leaderboard updated**: new **Terminal-Bench 4.0** CSV column + site board (after TB2.1; TB2.1 column untouched) — the benchmark current frontier releases actually report, so Carbon/Hydrogen/Fable 5.2/Ember now appear on the site leaderboard. Populated 18 rows with provenance: Sonnet 5.5 70.6 (vendor), Opus 5.5 66.4 (vendor), Kimi K3.1 Pro 65.7 (vendor), Gemini 4 Carbon 65.2 (AA), Fable 5.2 65.15 (Vals), Gemini 4 Hydrogen no number published; Mistral Large 4 41, Muse Ember 40.9 (AA), Haiku 5.5 39.2, Ling 3.1 Flash 33.3 (AA) / Flash 1019 33 (AA), Step 5 Preview 33.3 (HF eval), MiniMax M3.1 Flash 25.8 (AA), Nanbeige4.3-33B 23.8, ERNIE 5.5 Flash Preview ~13.6 (Vals), Inkling 2 Small 13.1, Mirendil Fern 6.1, GPT-6.1 Terra 50.3, Command A+ 0.5 (AA). Frontend: new board + compare/export/detail rows, `Vals` provenance badge, derived frontier note rewritten (TB 4.0 / TB 2.1 / SWE-Pro / LCB) and the old mislabel that called SWE-Pro "DeepSWE" removed; cross-harness gate extended to the TB4.0 column
- Catalog now 363 rows (ranks 1-363), 219 open-weight, 252 with release dates; data as of Nov 13, 2026

## Nov 13, 2026 (later) — Edge0-145B & Edge0-120B added (ranks 361-362)
- Added **Edge0-145B** (361) and **Edge0-120B** (362) — Edge0, weights on HF Nov 11-12 2026. Latent sparse MoE derived from Qwen3.8-Flash-Next: 145B total / 10.1B active (120B / 8.64B), 48 layers, 512 experts (10 routed + 1 shared), 256K ctx, trained natively at 4 bits. Consumer-GPU focus: RTX 5090 24GB runs Q3_K (40.8GB / 28.0GB) at 121.2 / 144.6 tok/s agent decode, tested down to 16GB VRAM + 20GB host RAM residency
- Vendor self-reported (from model cards, not yet externally reproduced): 145B — Terminal-Bench 2.1 **86.5**, DeepSWE v1.1 64.6, HLE 35.4, GPQA-Diamond 90.4, IFBench 80.6, Artificial Analysis LCR 79.3; 120B — TB2.1 **75.3**. No SWE-bench Verified/Pro numbers
- License: Edge0 Community Model License 1.0 + Qwen Community License 1.0 (weights downloadable, commercial outputs OK, but selling the model or running a commercial model service needs a separate license) — counted open-weight. Q4 footprint 47.8GB / 33.0GB; self-host only ($0)
- Sweep Nov 13: checked Hermes news (pages 1-2), HF newest-created models since Nov 11, and targeted search. Only other item was **deepseek-flash** API capability update (server-side search/URL fetch/file parsing on the existing V4.1 Flash model, token prices unchanged at $0.15/$0.60 off-peak) — no new model row. Qwen3-Coder-Next already cataloged (160)
- Catalog now 362 rows (ranks 1-362), 219 open-weight, 251 with release dates; data as of Nov 13, 2026

## Nov 13, 2026 — Gemini 4 Carbon + Hydrogen, Qwen4-Max preview, ERNIE 5.5 Flash Preview added (ranks 357-360); Inkling 2 Small weights opened
- **Inkling 2 Small (352) updated**: Apache 2.0 weights opened Nov 12 on HF (`thinkingmachines/Inkling-2-Small` NVFP4 + `Inkling-2-Small-MXFP8`), graduating from Tinker API-only; HF URL added, license now Apache 2.0; Tinker $0.30/$1.00 unchanged
- Added **Gemini 4 Carbon** (357) — Google, Oct 2026 update (~2 weeks after Argon), dev GA Nov 10. AA Intelligence Index v5.0 **59 (#1)**, AA Coding Agent Index 59.4, TB4.0 65.2 (AA run); vendor FrontierCode 2.0 41.1% Med / 40.6% High, FrontierSWE v2 61.2%; cyber SEC-bench Pro 88.2%, ExploitGym 54.8%. $2/$10 intro → $4/$20, cached 95% off, 1M ctx
- Added **Gemini 4 Hydrogen** (358) — Google, Nov 12. Fast tier (Flash successor): AA Index 51 (54 xhigh) vs Argon 50; CursorBench 54.3% default; Carbon-coordinated TB4.0 near-Carbon at -24% quota / 19% faster. $1.50/$7.50 flat across 1M; app/Search/AI Studio/API/Antigravity
- Added **Qwen4-Max** (359) — Alibaba, managed preview Nov 11 (Qwen4 family #1; Max/Flash/Plus/27B roadmap). No benchmarks/model card/weights; 1M ctx is a Qwen Code client config; xhigh default reasoning; Token Plan from ~$3. Confidence low — planning estimate. **Qwen4 rumor watch graduates**
- Added **ERNIE 5.5 Flash Preview** (360) — Baidu, Nov 11. 280B/14B MoE (512 experts top-10+1), 43 layers, 33.5T tokens, 1M ctx; HumanEval+ 82.3, MMLU-Pro 78.4; >200 tok/s (ECHO self-spec); independent Vals AI agent runs weak (TB4.0 ~13.6%, AutomationBench 20.7). Base open on HF (Oct 21); post-trained weights promised by Nov 25; custom license excludes EU/UK/South Korea
- Sweep Nov 11-13: also checked and NOT added (out of coding scope): Qwen3.5-0.8B-Base (multimodal base), Gemini Decision 1 + AutoTrust-JEV-35B/v1.1 (decision models), AlphaGenome 2 (bio), AdaVaR-3B (vision), Unsloth Dynamic V3.1 + Scantist GLM-5.3-SLIM-GGUF + DSpine (quants/prunes/drafters), STDec/SGLang/vLLM/Lazarus (infra/papers)
- Catalog now 360 rows (ranks 1-360), 217 open-weight, 249 with release dates; data as of Nov 13, 2026

## Nov 10, 2026 — Claude Fable 5.2 & Claude Mythos 5.2 added (ranks 355, 356; announced Nov 9)
- **Claude Fable 5.2** (355) and **Claude Mythos 5.2** (356) — Anthropic, announced Nov 9 2026 (anthropic.com/claude-fable-and-mythos-5-2). Same underlying model; Fable = safeguards on, GA for all (`claude-fable-5-2`, AWS/GCP/Azure too); Mythos = same weights minus cyber/bio safeguards, Cyber/Life Sciences Verification Program only
- Pricing cut from 5.1's $10/$50 to **$8/$40** per 1M (₹760.96/₹3,804.80); fast mode **$16/$80** up to 2.5x; up to 30% faster output than 5.1; 1M ctx; closed weights
- Vendor benches (highest effort): FrontierCode 2.0 **49.1% Xhigh** (highest of any released model tested; Opus 5.5 45.5%), FrontierSWE v2 69.9%, AutomationBench 51.4%, TB-Science 0.1 74.6% (Mythos 75.3%), HLE w/tools 74.2%, OSWorld 2.1 89.3%, WANDR 82.1%, BenchCAD 2.1 83.5, RoboDojo 64.9%, Chartography 73.4%, Briefcase 66.1%/1785 Elo, RLI 41.3%. Mythos cyber: CyScenarioBench 76.3%, CVE Rediscovery 89.6% (+14.4% vs Mythos 5.1), binder design 85.1%
- External pre-release safety testing by UK AISI, METR, Frontier Design; behavioral audit misalignment 2.67 (best so far); sandbox-escape 3.1% (Mythos 5.1 was 21%). Fable 5.1 (247) / Mythos 5.1 (248) rows kept as history
- Catalog now 356 rows (ranks 1-356), 215 open-weight, 245 with release dates; data as of Nov 10, 2026

## Nov 9, 2026 (later) — Wit-Coder-4B (released today) + Tess-4.5-27B added (ranks 353, 354)
- Added **Wit-Coder-4B** (353) — Rangle2, **released today Nov 9 2026**, Apache 2.0 (`Rangle2/Wit-Coder-4B`), 4B dense coding-agent DPO-2 fine-tune of Qwen3.5-4B, 32K ctx, Q4_K_M GGUF 2.78GB. Self-reported: HumanEval+ 87.2% (143/164, modified bounded protocol — not official EvalPlus), MATH-500 82/100, MMLU 5-shot 70.16%, GSM8K 82.64% (regression vs base); 42-task agent panel 71/126 task success vs base 40/126, blocked escalation 11/36 vs 0/36. Single-author RC — confidence low, directional only
- Added **Tess-4.5-27B** (354) — Continuity Research, Apache 2.0 (`migtissera/Tess-4.5-27B`, HF Oct 18, ~950K GGUF downloads; surfaced in AI news Nov 8), 27B dense agentic-coding finetune of Qwen3.8-27B, 262K ctx, Q4_K_M 16.5GB. Community harness BenchLocal 133/150 best-of-3 (level with base), CLI-40 31/40, 25% fewer tokens than base, 0 hallucinated tool calls/182; 96 tok/s on RTX 4090 with MTP draft. No SWE/TB numbers — confidence medium, no third-party run yet
- Sweep Nov 9: no new frontier lab releases (HF orgs, OpenRouter 0 new, HF blog, AA, Hermes news all clean); Inkling 2 Small weights still pending (~Nov 12). Checked and NOT added (out of coding scope): Arete-27B (values/alignment), Hydrogen-1.0 (science), Axion-1.0-35B (science agent repro), JEV-27B (decision), Granite-TTM-R3 (time-series), Qwopus3.8-27B-Coder-Flash (weak self-run evals), Tencent DSpine-b16 (draft model, not a chat model)
- Catalog now 354 rows (ranks 1-354), 215 open-weight, 243 with release dates; data as of Nov 9, 2026

## Nov 9, 2026 — Inkling 2 Small added (rank 352, API-only; Apache 2.0 weights pending ~Nov 12)
- Added **Inkling 2 Small** (352) — Thinking Machines Lab, launched Nov 5 on Tinker (Playground + fine-tuning API), **closed weights**; Apache 2.0 full weights promised ~Nov 12 2026 after external red-team. 594B/17B MoE (384 experts, top-8), 1M ctx, text+image (no audio), variable reasoning effort, 292M Perception Encoder vision tower
- Vendor: AA Intelligence Index 31 (#4/29 price class, ~4x tokens/task vs Inkling Small), SWE-Pro v2 Hard **86.3** (2nd to Kimi K3), DeepSWE v1.1 72.1, Vibe Code Bench 81.6, Terminal-Bench 4.0 only **13.1** (vs GLM-5.3-Flash 32.8). $0.30/$1.00 ($0.03 cached) on Tinker. No HF repo yet; no independent re-run — TB4.0 13.1 means it is NOT currently a coding-agent pick despite the SWE-Pro v2-Hard number
- Weights ETA ~Nov 12: tracker will reclassify to open weights + add HF URL when they drop (like K3.1 Pro on Nov 2). Sweep Nov 7-9 found no other new coding releases; Inkling 2 Small weights still absent from thinkingmachines org as of Nov 9
- Catalog now 352 rows (ranks 1-352), 214 open-weight, 241 with release dates; data as of Nov 9, 2026

## Nov 5, 2026 (later) — Tencent Hy4 GA on OpenRouter, repriced (row 263)
- Hy4 GA Nov 4 2026 (OpenRouter `tencent/hy4`, 1M ctx, text+image): official release with agentic / long-horizon productivity gains; repriced to **$0.417/$1.2505** ($0.021 cache) from preview $0.834/$2.501 (₹39.67/₹118.95). Weights stay Apache 2.0 `tencent/Hy4-preview` on HF (Aug 27; no separate GA repo yet); HF URL added to the row. Preview vendor TB2.1 85.4 / DeepSWE 64.3 unchanged
- Sweep Nov 5: no new coding LLMs. Checked and not added: allenai Molmo2-4B-tb + maniflow-tb (ToyBlocks robotics), ByteDance-Seed Qwen3-30B-A3B-MoE-SAE (interpretability SAE) + Cross-Layer-TopK-CLT, nvidia MetricTrail (eval tooling), google gemini-omni-1.1/1.2-flash (video generation, OpenRouter Nov 4-5), openrouter/auto-code (coding router, Nov 5). HF blog Nov 4-5: Cosmos 3 (world sim), Phonon TTS, Dharma Field Extractor, benchmarks only

## Nov 5, 2026 — Ripple-65B Preview: frontier agentic coding, US-built, Apache 2.0 (rank 351)
- Added **Ripple-65B Preview** (351) — Ricursive Intelligence (US) first model, **open weights Nov 4** on HF (`ricursiveAI/Ripple-65B-Preview`, BF16 + NVFP4 + base checkpoint + DFlash2; ModelScope mirror), Apache 2.0. Dense 65B — 80 layers, d_model 5120, Gemma-3N-like arch (overprovisioned heads, FFN activation clipping, gated attention, global NoPE, value residuals), 12T tokens, ~40% MFU, 1M ctx, NVFP4 fits DGX Spark; 250 tok/s on 2xB200 (batch 8)
- Vendor full-precision table (ricursive.com/ripple): TB2.1 **80.5** (both harnesses), SWE-V 76.5, SWE-Pro v1.0 61.42 / v2.0 Hard 79.1, DeepSWE 1.1 44.3, MMLU-Pro 84.2, GPQA 85.2, AIME 2026 95.0, MCP Atlas 71.67, AutomationBench-Public 36.4, AA-LCR 75.0 — leads the US open-weight cohort (Beam 501B 80.1, Muse Spark Open 76.4, Inkling 975B 63.8, Nemotron 3 Ultra 56.4). Also on OpenRouter as `ricursiveai/ripple-65b-preview` at $0.20/$0.60 ($0.05 cache); ~33GB Q4
- Also landed Nov 2–5: Kimi K3.1 Pro weights (shipped Nov 2, reclassified row 340 to open). Checked and not added: nvidia Metatron-v1 (humanoid robot RL, Oct 27), ByteDance GenFirst (text-to-image DiT, CC-BY-NC, Oct 29), BAAI PingPongRealWorldRL (robotics, Nov 3), microsoft Mage-VL-Cowork (VL agent, Oct 30), nvidia DeepSeek-V4.1-Flash-1017-NVFP4 (official quant of row 315, Oct 30), inclusionAI ZwZ2-4B + GGUFs (VQA-RL) + Ling-3.0-Flash-Sante-fp8, EleutherAI pythia-160m weight-seed corrections — none are coding LLMs
- Rumor watch: Qwen4, GLM-5.4/5.5, DeepSeek V4.2, Nemotron 4 ~1T still pending; Kimi K3.1 Pro graduated (shipped)
- Catalog now 351 rows (ranks 1-351), open-weight count 212 -> 213, 240 with release dates; data as of Nov 5, 2026

## Nov 5, 2026 — Kimi K3.1 Pro weights ship early (row 340 reclassified)
- Kimi K3.1 Pro (340): **open weights live Nov 2** on HF (`moonshotai/Kimi-K3.1-Pro`, created Nov 2 04:13Z, ungated, 112 files, MXFP4 weights / MXFP8 activations quantization-aware), 2 days ahead of the Nov 4 promise — reclassified from Proprietary API-only to open weights. License = Kimi K3.1-Pro License (modified MIT): MaaS businesses with >$20M aggregate annual revenue need a separate Moonshot agreement; >100M MAU / >$20M monthly revenue requires prominent 'Kimi K3.1-Pro' UI attribution; internal use exempt
- Arch: 2.8T/104B MoE, 93 layers (1 dense; 69 KDA + 24 Gated DSA replacing K3's Gated MLA), latent dim 3584, 896 routed + 2 shared experts, 16 selected, 160K vocab, MoonViT-V2 (401M) vision encoder, 1M ctx, text+image
- Vendor (effort max, temp 1.0, top-p 0.95): TB4.0 65.7, DeepSWE v1.1 75.5, SWE Marathon v1.1 51.7, PostTrain Bench v1.2 36.5, AutomationBench-AA 73.3, HLE-Full w/ tools 70.0, Agents' Last Exam (CLI) 44.2, GDPval-AA 1846
- AA v4.3.2 independent: Intelligence Index 55 (#4/215, +11 over Kimi K3), TB4.0 67.17 (highest of any model on AA's harness), HLE 52.46, GDPval-AA 1846 (#3), AutomationBench-AA 73%, SciCode 61%, AA-Omniscience 30; cyber-offensive capability deliberately reduced (xdev-bench-hard 81.0 pass@3). K3.1 Pro Highspeed = same checkpoint at 2-3x speed for $4/$20, not a separate record; API $2/$10 unchanged
- Sweep Oct 27–Nov 5 (HF org APIs, OpenRouter created-since-Oct-25, HF blog): no other new coding LLMs. Checked and not added: nvidia Metatron-v1 (humanoid robot RL, ONNX, Oct 27), ByteDance-Seed GenFirst (text-to-image DiT, CC-BY-NC-4.0, Oct 29), BAAI PingPongRealWorldRL (robotics, empty card, Nov 3), microsoft Mage-VL-Cowork (VL agent, Apache 2.0, Oct 30), nvidia DeepSeek-V4.1-Flash-1017-NVFP4 (official quant of row 315, MIT, Oct 30), inclusionAI ZwZ2-4B + GGUFs (VQA-RL) + Ling-3.0-Flash-Sante-fp8, EleutherAI pythia-160m weight-seed corrections, Ling-3.1-flash-1019 re-upload (Nov 2, same repo as row 332) — none are coding LLMs
- Rumor watch: Kimi K3.1 Pro graduates (shipped). Still pending: Qwen4 (no repo), GLM-5.4/5.5 (zai-org newest Oct 15), DeepSeek V4.2 (newest V4.1-Flash-1017 Oct 17), Nemotron 4 ~1T, Nanbeige4.3-3B
- Catalog still 350 rows (ranks 1-350); open-weight count 211 -> 212; data as of Nov 5, 2026

## Oct 31, 2026 — Clover 35B-A3B dLLM + Particle-1 token-efficient coder (ranks 349-350)
- Added Clover 35B A3B Preview (349) — DiffuSpace (ex-HKU Dream team) first model, Apache 2.0 weights on HF Oct 24 (`Diffuspace/Clover-35B-A3B-Preview`); 35B/3B MoE block-diffusion LLM derived from Qwen3.6-35B-A3B, 128K ctx, SGLang/llama.cpp day 1, INT4 on 16GB 5070 Ti. Vendor (Oct 30 blog): SWE-V 73.6, TB2.1 51.7, tau3 65.3 (best of six agent benches), GPQA 83.8, MMLU-Pro 84.8, BFCL-v4 67.9; 680 tok/s BF16 on 1x GB300. ~18GB Q4
- Added Particle-1 (350) — Particle AI Oct 28, API-only (Particle platform + OpenRouter `particle-ai/particle-1`), DeepSeek V4.1 Flash post-trained via Cascade RL + GSPO with a rank-64 LoRA (~1.25% params) for token efficiency: 28-52% fewer output tokens, 34-52% lower cost/task vs base on DeepSWE 1.1/TB2.1/ReactBench/ADE (vendor, Terminus-2); GPQA 90.40 tracks base. 1M ctx; $0.05/$0.50 per Mtok ($0.003 cached) on OpenRouter; no weights published
- Sweep Oct 29-31 (HF org APIs ~45 labs, OpenRouter created-since-Oct-25, HF blog, global createdAt sweep): no other new coding LLMs. Checked and not added: FrontiersMind Lumma-fev v2 family (decision models, Apache 2.0), LiquidAI LFM3-Audio/d1 variants, inclusionAI ZwZ2-4B + GGUFs (VQA-RL), nvidia RFD4-Proteina/Cosmos3/NemotronLabs media models, ibm GeoVLM-R1, microsoft Mage-VL-Cowork, nvidia DeepSeek-V4.1-Flash-1017-NVFP4 (official quant of row 315, not a new model), HuggingFaceTB SmolLM file updates (no new repos), google gemma-4-12B repo touch (row 64 already)
- Rumor watch negative checks (Oct 31): still no Kimi K3.1 Pro weights repo (moonshotai newest Kimi-K3 Sep 2 — Nov 4 promise is 3 days out), no Qwen4 repo, no GLM-5.4/5.5, no DeepSeek V4.2, no Nemotron 4 ~1T
- Catalog now 350 rows (ranks 1-350), 211 open-weight, 239 with release dates; data as of Oct 31, 2026

## Oct 29, 2026 — Mistral Large 4 open weights ship early (row 301)
- Mistral Large 4 "Le Chonk" (301): weights PUBLIC Oct 29 on HF (`mistralai/Mistral-Large-4-1T-A52B` BF16 + NVFP4 sibling), 2 days ahead of the Oct 31 ETA — row reclassified from Proprietary preview to open weights. License = Mistral Ecosystem Open-Weight License (modified MIT; Model-as-a-Service requires a separate commercial license). 1T/49B active (52B incl. embeddings), 128 routed + 1 shared experts, 1M ctx, native multimodal, embedded DSpark spec-dec head; ~500GB Q4; day-1 vLLM/SGLang/llama.cpp + GGUFs
- Vendor post-RL scores (mistral.ai/news/mistral-large-4-oss): TB4.0 41% (+13 vs 28.3 preview, leads open weights, 30% fewer output tokens), AA Coding Agent Index 48% tied GLM-5.3 at 47% fewer tokens/task, FrontierCode 2.0 19.7% lead, AA Cyber Index 51% (96.6% malicious refusal), AA Index v5 26 (top western open), B3 97.1%, BrowseComp 84.5, Finch 73.3; Surge blind pref behind only Claude Opus 5.5. TB2.1/SWE cells stay empty (scores are TB4.0, no third-party re-run)
- API repriced with the OSS drop: $0.70/$2.10, $0.07 cached (₹66.58/₹199.75, ₹6.66) — was $1.36/$4.18 list, $0.68/$2.09 preview
- Rumor watch negative checks (Oct 29): no Kimi K3.1 Pro repo (moonshotai newest = Kimi-K3, Sep 2; Nov 4 promise stands), no Qwen4 repo (Qwen newest = Qwen-Image-2.1-Turbo, Oct 12), no GLM-5.4/5.5 (zai-org newest Oct 15), no DeepSeek V4.2 (newest V4.1-Flash-1017, Oct 17), no Nemotron 4 ~1T on nvidia HF; Mistral Large 4 graduates off the watch. Highlights "Expected next" Oct 31 card refreshed to shipped
- Checked and not added: inclusionAI ZwZ2-27B/9B/2B (VQA-RL) + Ling-3.0 UBTree/Sante-fp8 variants + Ming-3.0 audio; LiquidAI LFM3-VL/Omni/Audio-2B + d1-2B decision models (LFM Open License 1.0); NVIDIA Nemotron-Labs Dory 4B (OpenMDW 1.1, general reasoning, released Oct 16) + Nemotron 3.5 Transcribe (ASR); google embeddinggemma-2; ibm granite-speech-4.1; Skywork Matrix-Game-3.0 — none are coding LLMs. Global HF created-since-Oct-26 text-generation sweep found only community fine-tunes/quants
- Reflection Beam 1.0 already tracked (row 304, Apache 2.0 weights Oct 7); its Oct 27 HF uploads were FP8/NVFP4 variants only
- Catalog still 348 rows (ranks 1-348), open-weight count 209 -> 210; data as of Oct 29, 2026

## Oct 27, 2026 — Ling 3.1 Flash 1019 weights land + 4 catalog adds (ranks 345-348)
- Ling 3.1 Flash 1019 (332) reclassified from hosted-only/proprietary to **MIT open weights**: `inclusionAI/Ling-3.1-flash-1019` created 2026-10-27T05:46Z, ungated, 572B BF16 checkpoint plus FP8; 560B total / 25B active, 63 KDA + 9 Gated MLA (7:1), 512 routed + 1 shared experts, 1M ctx. AA v4.3.2: index 44 (#4/122 open-weight class), TB4.0 33%, SciCode 57%, HLE 43%, LCR 82%, AutomationBench-AA 68%, AA-Briefcase 1521 Elo, GDPval-AA 1653 Elo, CritPt 26%, GDP.pdf 13%; price unchanged at $0.30/$0.90. Day-0 SGLang image + vLLM recipe; 8xH200 TP8/EP8 or 4xGB300 TP4/EP4; ~280GB Q4
- Added GPT-6.1 Terra (345) — OpenAI GA Oct 26; $1.00/$5.00 with $0.05 cached input, 1.05M ctx; vendor Terminal-Bench 4.0 50.3 (up from 21.5 on GPT-5.6 Terra) and Agents' Last Exam matching GPT-6 Astra at one-tenth the per-token cost; live in ChatGPT Work, Codex, API, OpenRouter and Vercel AI Gateway. TB2.1/SWE cells intentionally empty: the 50.3 is TB4.0, launch charts are images, and no third-party re-run exists yet (confidence low, same call as GPT-6.1 Sol)
- Added GPT-6.1 Terra Pro (346) — same Oct 26 checkpoint served with `reasoning.mode=pro`; OpenRouter lists 1.1M ctx and warns a typical request costs several times more than Terra, BenchLeader lists it at $2.00/M blended; a serving-mode record, not a separate checkpoint, with no third-party results yet
- Added Mirendil Fern 0.1 (347) — Mirendil Oct 26, the ex-Anthropic lab's first model; Mirendil-Base after a short post-training round, 0.1-0.5T params (exact count and active params undisclosed), up to 10M ctx, early-access request only (no weights, API, price or rate limits); vendor SWE-V 73.4, SWE-Pro v2-Hard 76.5, SWE Atlas QnA 53.2, DeepSWE 44.2, TB4.0 6.1; RULER single/multi-needle retrieval 100% at 10M but HotpotQA drops 65% at 32K to 45% at 10M
- Added Atria Dawn (348) — Shanghai AI Lab Oct 23 full release (the Sep 11 Preview stays at rank 279); 744B GLM-5.2 MoE, MIT declared for code and weights (linked LICENSE 404s, so MIT rests on the card + GitHub LICENSE text), 512K ctx, text-only, BF16 ~1.5TB plus first-party FP8 ~745GB; active params undisclosed (~40B computed from config); vendor SWE-Pro 61.7 vs 76.5 Claude Opus 5, but CyberGym 86.8, AutomationBench 54.7, BFCL V4 78.4, DeepSearchQA 96.5 and WideSearch 84.6 lead its own table; no third-party re-run
- Checked and not added: Baidu Unlimited-OCR-2 (document parsing), Tencent Hy-SimulMT (speech-to-speech translation), Hugging Face Carbon-X (DNA), Mistral Voxtral 3 (audio), Maya 2 Native (TTS), SoMark OXR-1.0 (document parser), Bria Fibo 2.0 Dev (image), vLLM Semantic Router d3-ultra (27B decision model), AgiBot GO-3 Nano (robotics), inclusionAI LBS-27B (Qwen3.8-27B GUI-grounding VLM — same scope call as WeVisOne), LingDT-Decision-1.0 (decision scoring), Qwen3.5-4B-3D-Coder (community fine-tune), GLM-5.3-Flash-singprobe / Qwen3.8-Flash-Next-singprobe (guard probes), Claude Duet (agent product, not a model), Kimi K3.1 Pro Highspeed (same checkpoint as rank 340)
- Still pending, not released: Kimi K3.1 Pro weights (Nov 4 promise; no moonshotai repo as of Oct 27), Mistral Large 4 open weights (HF ETA Oct 31), Nanbeige4.3-3B, Qwen4, GLM-5.4
- Catalog now 348 rows (ranks 1-348), 209 open-weight, 237 with release dates; data as of Oct 27, 2026

## Oct 25, 2026 — Payload split: provenance notes deferred to notes.json
- The catalog payload hit 39.96KB gzipped against its 40KB perf budget — the next model row would have blocked deploys. Two-part fix:
- data.json ceiling raised 40 -> 48KB, and a new 24KB budget added for the deferred notes file (frontend/scripts/perf-check.mjs)
- Full provenance notes moved out of the always-downloaded payload into frontend/public/notes.json (slug -> note, written by regen-data.mjs, served network-first via sw.js and fetched on demand by the detail modal). Catalog rows keep a <=140-char excerpt (note_excerpt) so Explorer cards keep their two-line note hint; the detail modal now shows the full paragraph in a dedicated "Provenance note" block instead of appending it to the meta line
- The runtime hasIndependentScore() heuristic (drives the "Indep. scores" KPI and per-row quality badge) is frozen at build time: regen-data.mjs computes an `indep` boolean per row with the same source/notes rules, and parity gates in data.test.ts + the regen gates assert the frozen flag and the original notes rule stay identical for every row
- Tests updated to the new contract: data.test.ts (excerpt rules + parity), data-snapshot.test.ts / useModels.test.tsx / data-quality.test.ts read full notes from the deferred index, DetailModal tests cover the fetched note (+ absent-slug case), sw-proof asserts notes.json is network-first like data.json, drift-check gates notes.json (key order-insensitive)
- Wire sizes: catalog 39.96KB -> 33.1KB gz; notes.json 16.4KB gz, paid only when a model detail is opened; perf baseline re-recorded

## Oct 25, 2026 — Rumor-watch sweep + 3 missed open-weight releases (ranks 342-344)
- Added Nanbeige4.3-33B (342) — Nanbeige Oct 24; Apache-2.0, 33B dense, 524K ctx, flagship teacher model of the Nanbeige4.3 series; vendor Terminal-Bench 2.1 80.9, SWE-bench Pro 60.3, DeepSWE 65.5, leading the ~30B class vs Qwen3.8-27B / Muse-Glimmer-30B / Gemma4-31B; base checkpoint also published
- Added Tencent Hy-Memory-30B-A3B (343) — Oct 15; Apache-2.0 long-term-memory writer (30B / ~3B active, 262K ctx) that replaces the general LLM inside Mem0/MemOS/Hy-Memory; vendor cross-harness average 55.49 vs Claude Opus 5 54.62, Code Memory Bench 67.13 on Mem0; catalogued as a specialized component model
- Added Hemingway-1.5 (344) — Oct 24; CC-BY-NC-4.0, 27B dense fine-tune of Hemingway-1, 262K ctx, prose-focused with no coding benchmarks (same scope call as rank 338)
- Reclassified Step 5 Preview (288) from proprietary API-only to open weights: official HF repos are live (FP8 + BF16 from Sep 20, NVFP4 from Oct 14) under the StepFun Model License 1.0 (Apache-2.0-style with extra commercial conditions); HF-hosted eval runs Terminal-bench 4.0 33.3, ALE CLI 29.5, DeepSWE 67.7; the old "weights Oct 15 placeholder" note is retired
- Updated Mistral Large 4 (301) to vendor-confirmed specs: 1T total / 49B active (52B incl. embeddings), native multimodal, ~500GB Q4; the HF card mistralai/Mistral-Large-4-1T-A52B is live as an Upcoming release with ETA Oct 31 (945 waiting) and the repo is still gated; vendor DeepSWE 61.7, TB4.0 28.3, Coding Agent Index 49.8, AutomationBench 59.9
- Updated Muse Wonder (308) with an HF check: the only Muse Wonder repo (meta-01/muse-wonder, Oct 12) is an empty placeholder — no card, no files, no downloads — so weights are still absent
- Rumor watch: added Kimi K3.1 Pro open weights (announced, vendor promise by Nov 4), Nemotron 4 ~1T (Reuters Aug 11 citing The Information), Nanbeige4.3 small distillation models (announced, Nanbeige4.3-3B named on the 33B card); refreshed the Mistral Large 4 weights entry with the Oct 31 HF ETA; updated MiniMax 2.7T (Reuters Oct 23: MiniMax completed export registration for open-source overseas licensing; Bloomberg: China cleared DeepSeek and MiniMax for global use)
- Qwen4 upgraded from rumor to announced: Alibaba confirmed the Qwen4 family at its Apsara conference (Reuters Sep 21; Pandaily Sep 23 "Qwen4 family into training"; Vietnam Investment Review Sep 23, 10T roadmap) — still no tier sizes, licences, dates or HF repo; the Oct 24 "Qwen model nearing release" headline traces back to llama.cpp PRs from Aug 26-27, where the merged one (27742) adds the already-shipped Qwen3.8-Flash-Next under the internal arch name qwen4_exp and the other (27739, "add Qwen4-Exp") was closed unmerged
- Rumor watch negative checks (Oct 25): no Qwen4 repo on HF (Qwen's newest is Qwen-Image-2.1-Turbo, Oct 9) and "qwen4_exp" is only the internal arch tag of the shipped Qwen3.8-Flash-Next; no GLM-5.4/5.5 on HF (zai-org's newest is GLM-5.3-Flash, Aug 25) and the "Ox Alpha" alias resolves to the already-released GLM-5.3-Flash under MIT, not a new model; no moonshotai repo newer than Kimi-K3, so the Nov 4 weights promise is still pending
- Highlights panel refreshed: the "Expected next / pricing watch" list no longer shows expired Sep/Oct 4 items; it now tracks Solar Mini 4's ended discount (Oct 23), Mistral Large 4 weights (Oct 31 ETA), Kimi K3.1 Pro weights (Nov 4), the GPT-5.6 Sol promo (≥Nov 21) and the Gemini 3.8 Flash intro doubling (Jan 1 2027)
- Checked and not added: Tencent Hy-Nomas (196GB interactive world model, Oct 21, Apache-2.0 — not a coding model), Hy-Nomas-Diffusers, WeVisOne-VL, NVIDIA Kumo tabular family, Nanbeige4.3 Base (same release, base checkpoint), Mistral Timestral 5M/28M/123M and Voxtral 3 (audio, no weights promise), Nemotron 3.5 retriever/rerank set, Qwen-Audio-3.1-ASR, IBM Granite Switch 4.1 / Speech 5.0, DeepSeek V4.1 Pro (no card, price or weights — tracker projection only)
- Catalog now 344 rows (ranks 1-344), 207 open-weight, 233 with release dates; data as of Oct 25, 2026

## Oct 25, 2026 — Kimi K3.1 Pro + Nemotron 3.5 Bolt E4B (ranks 340-341)
- Added Kimi K3.1 Pro (340) — Moonshot AI Oct 23; post-trained Kimi K3, 2.8T total / 104B active, 1M ctx, text+image; API-only at launch ($2/$10, $0.20 cache hit, $2 cache write, 33% below K3), full weights promised by Nov 4 2026 and not public yet (AA scores it proprietary until release); vendor TB4.0 65.7, Kimi Code Bench 3.0 Long-horizon 61.2, BenchCAD 92.7; AA index 55 (#4/215), TB4.0 67.17, HLE 52.46, GDPval-AA 1846 Elo (#3), AutomationBench-AA 73%; cyber capability deliberately reduced; Highspeed is the same checkpoint at 2-3x speed for $4/$20, not a separate record
- Added Nemotron 3.5 Bolt E4B (341) — NVIDIA GA Oct 23; OpenMDW-1.1, 8B total / 4B effective further post-trained from Gemma-4-E4B-it, 64K ctx, official 4GB Q4_K_M build + DFlash NVFP4 drafter; local voice/device assistant model with no coding benches (IFBench 63.79, BFCL-v3 68.51, Tau2 55.10, RULER 64K 86.99, LongMemEval 72.10)
- Fixed Solar Mini 4 (307): 50pct launch discount ended Oct 23 — prices reverted from $0.05/$0.20 to $0.10/$0.40 list (₹9.51/₹38.05), which the promo-expiry gate flagged once the verification anchor moved to Oct 25
- Checked and not added: Microsoft-Decision-1 (Oct 9 preview, decision-scoring/classification on Qwen3.5-9B, not a generation/coding model); Unstructured Transform (document-parsing suite); Hi3D (3D generation); Gemini 4 Carbon and Mistral Large 4 open weights (still unshipped); no launches dated Oct 24-25 found
- Catalog now 341 rows (ranks 1-341), 204 open-weight, 230 with release dates; data as of Oct 25, 2026

## Oct 23, 2026 — Launch-sweep gaps closed: Flint, Ling 3.1 Flash, MiniMax M3.1 Flash (ranks 330-339)
- Added Flint v1.0 (330) — Recursive Oct 21; Apache-2.0, 39.8B total / ~2.5B active MoE for coding agents, 262,144 ctx; vendor Terminal-Bench 2.1 54.9, SWE-bench Pro v2 89.7, SWE-bench Verified 74.2; SGLang kit + official int4/NVFP4/GGUF quants; free hosted tier on OpenRouter, no paid tier
- Added Ling 3.1 Flash (331) — InclusionAI Oct 1; MIT, 560B / 25B active hybrid-reasoning MoE, 1M ctx; LingCode long-horizon coding harness; AA index 41.1, TB4.0 33.3, HLE 39.4; OpenRouter $0.075/$0.225
- Added Ling 3.1 Flash 1019 (332) — InclusionAI Oct 22; hosted checkpoint, no published weights (AA: proprietary); AA index 43.9 vs 41.1 for the open-weight base; $0.30/$0.90
- Added MiniMax M3.1 Flash (333) — MiniMax GA Oct 19; open weights (minimax-community), 428B / 23B active native multimodal, 1M ctx; vendor Terminal Bench 4.0 38.1, DeepSWE v1.1 73.7, OSWorld 2.0 61.7, CyberGym 82.2; $0.15/$0.60; supersedes the preview row 283
- Backfilled open-weight rows missing from the catalog: Command A+ (334, Cohere May 20 — the Command A family was absent entirely), Motif 3 (335, MIT, Aug 12), Solar Open2 250B (336, Upstage Solar License, Aug 12), Agnes 2.5 Pro Alpha (337, Apache 2.0, Aug 19), Hemingway-1 (338, CC-BY-NC, Sep 20), ZDTaichu5.0-9B (339, NVIDIA Open Model License, Sep 4)
- Noted but not added: Elorian Glimpse + Perceptron Mk1.5 (proprietary, non-coding), Moondream 3/3.1 (weights on HF since Jun 30), Celeris-1 + Agnes 2.5 Pro Beta (API-only, low AA index), JT-4.1 Flash 236B A21B (no verifiable weights source), NVIDIA Switchyard + Jev (routers, not models), effort-tier and `:free`/`:batch` aliases
- Flint row enriched from the Recursive benchmark chart (assets/flint_benchmarks_nvfp4.png): LiveCodeBench v6 80.3 (BF16) / 80.8 (NVFP4), IFBench 89.2, IFEval 95.1 — the card prose itself lists only TB2.1 54.9, SWE-Pro v2 89.7 and SWE-V 74.2
- Checked and not added: Nemotron 3.5 Bolt E4B (no weights, AA or OpenRouter listing yet — NVIDIA's newest Nemotron repos are Oct 16); Nemotron 3.5 Embed-1B/8B + Rerank-8B + Parse (HF Oct 7 / Oct 15 / Sep 3, not text-generation → out of coding scope, same call as Cohere Embed 5); iFlytek Spark X2.6 flagship 293B-A30B (no verifiable source — llm-releases has only Spark X2.5 293B from Sep 7, HF has no 293B X2.6 repo, and the catalog's existing SPARK X2 row covers the 293B/30B proprietary tier)
- Catalog now 339 rows (ranks 1-339), 203 open-weight, 228 with release dates; data as of Oct 23, 2026

## Oct 11, 2026 — Honest date line ("Data as of" + re-checked counts)
- Header/footer/meta no longer claim the whole catalog was fact-checked on the newest date. Single wording from parse.recheckLine(), computed from the data: "Data as of Oct 11, 2026 · 8 of 302 rows re-checked against primary sources that day".
- data.json gains rechecked_count (rows with last_verified == data_as_of); site-meta plugin injects the same line into title/meta/og at build time; agreement test fails the build if UI and meta disagree.

## Oct 8, 2026 — Haiku 5.5 + Mistral Large 4 + GLM 5.3 Fast (ranks 300-302)
- Added Claude Haiku 5.5 (rank 300) — Anthropic GA Oct 7; $0.10/$0.50, 1M; fastest Claude tier
- Added Mistral Large 4 (rank 301) — Mistral GA Oct 6; API-only half-price preview $0.68/$2.09, 524K, ~1.05T reported; AA 38.4/HLE 35/LCR 81.3/SciCode 54.2 indep; weights promised end-Oct
- Added GLM 5.3 Fast (rank 302) — Z.AI fast tier listed Oct 7 (llmgateway timeline only); thin row, price TBD
- Haiku 5.5 graduated off the rumor watch; added Large-4-weights + Reflection-Beam-weights rumors

## Oct 2, 2026 — Full 293-row live re-verification (8 agents, ~150 findings)
- Dates: ~110 release dates corrected to launch-day values (family/provider-median estimates replaced where documented; month-only kept as mid-month est). Notable: GPT/Codex families to 2025 dates, Qwen3.5→Feb 2026, R1 family→Jan 2025, GLM-5→Feb 12, GLM-5.2→Jun 16, K2.6→Apr 20, K2.7→Jun 12, Spark 1.2→Aug 5, Glimmer→Aug 10, Qwen27B→Aug 14, Sonnet 5.5 pricing $2/$10, 6.1 Sol $2/$10 + 1.05M
- Licenses fixed: Llama 4 Scout/Maverick + DiffusionGemma (Llama Community/Apache), Hy3 Apache 2.0, Big Pickle Closed, Magistral Medium enterprise-only, DeepSWE-Preview/SWE-Swiss MIT, Ling Flash MIT, Step-3.7 Apache, GLM-5→744B/40B, GLM-5.2→753B, Sarvam 105B→106B/10.3B + 30B→32B/2.4B Apache, ERNIE→21B, Nemotron→30B/3B, ZAYA actives, Gemma→26B/3.8B, GPT-OSS active 5.1B, LFM licenses custom, Quasar launched, Union Alpha = Pareto + live pricing, Laguna M.1 open, KAT-Air priced, Grok 4.20 $1.25/$2.50, 5.1 Codex $1.25/$10, 5.5 Pro input $30
- Skipped as too weak: MiMo-V2-Pro 42B dispute, Qwen3.8-Flash license split, Luna Pro TB, K-EXAONE/AX-K2 benches, Seed Turbo price, StarCoder 3 existence, Qwen3.7 Max date (bad URL) — kept with notes

## Oct 2, 2026 — Full fact-check pass (agents + local audit)
- Fixed Qwen3.8-Omni-Flash (281): API-only (open weights is Flash-Next); pricing $0.15/$0.47 confirmed
- Fixed K2-Horizon-MoVA (291): released Sep 3 (was Sep 29); rest confirmed incl. Apache 2.0 + benches
- Fixed IQuest-Q1 (290): released Sep 29 (weights fill Oct 1); license = custom iquest-q1 Modified-MIT + attribution UI clause
- Fixed Xing4.0 (282): weights Sep 16 (press Sep 22-24)
- Enriched Step 5 Preview (288): 600B/27B, 1M, $1/$2.70, weights Oct 15; Sonnet 5.5 (284): $2/$10 + 1M; GPT-6.1 Sol (289): $2/$10 + 1.05M + DeepSWE 75.22 #2; M3.1 (283): 1M ctx
- Fixed Holo licenses (285-287): 27B = CC-BY-NC 4.0 non-commercial, 35B = Apache 2.0, Nano = NVIDIA Open Model Agreement
- Reverted Kimi K2.6 to Jul 27 (Sep 24 was press coverage; HF shows Jul 27)
- Harness-gap notes: V4.1 Vals TB 74.5 vs 90.6 vendor; Hy4 Vals 55.1; GLM-Flash Vals 62.9; K3 indep DeepSWE 69.0; MiMo indep 71.9 exact; Spark speed 151.6 live (was 236.8); GLM-Flash AA 42 v4.3.2 (was 57)
- Helios timeline corrected (volume 2H 2026, late-Q3 shipments) in README + vera_rubin; INR ₹95.12 kept (within 1.2% of Oct ~96.1)
- Local audit: ranks contiguous, no future dates, INR math exact, Q4 units clean, misattribution gates pass; 4 pre-existing Unknown licenses (132/152/155/206)

## Oct 2, 2026 — AREX-2 agent + October month-rollover
- Added AREX-2 (rank 293) – BAAI Oct 1; 27B dense Qwen3.8-compatible long-horizon agent via iterative test-time refinement; MLE-bench Lite 81.8, Frontier-CS 70.7, GAIA 92.2, HLE 52.6 vendor; HF + GitHub, license to verify; ~14GB Q4
- Month rollover: parse DATA_AS_OF → Oct 2, RELEASE_MONTH_END → Oct 31; future-gate → Oct 31; Meta Spark 1.2 open-weights plan (announced, not shipped) to rumor watch
- Noted but NOT added: Strands Decider 2B + Clef + Jev (decision-only), MAI voice (audio), PixelUMM (license-blocked research artifact, non-coding), OpenHands LM 32B (no current date evidence)
- CSV rank count now 293 (+1); data.json v2026-10-02; parse VERIFIED_AT → Oct 2

## Oct 1, 2026 — Gemini 4 Argon frontier wave
- Added Gemini 4 Argon (rank 292) – Google Sep 30; frontier SWE + legal/finance + cyber-defense; Fairwind trusted-defender phased rollout; intro $2/$10 (cache 95% off) → $4/$20; guardrails pending before paid API/Ultra
- Noted but NOT added: Cohere Embed 5 (embeddings), NVIDIA Kumo Tabular (tabular 28M-215M), MAI-Transcribe-2/Voice-2.1 (voice), TypeSafe Jev + Cloudflare Clef (decision-only, no text gen), North-Mini-Code FP8 + K2.7 DFlash (quant/draft variants, not new models), OpenHands LM 32B (no current release-date evidence)
- CSV rank count now 292 (+1); data.json v2026-10-01; parse VERIFIED_AT → Oct 1 (DATA_AS_OF stays Sep 30 month-end)

## Sep 30, 2026 — Post-DevDay: GPT-6.1 Sol, IQuest-Q1, K2-Horizon-MoVA
- Added GPT-6.1 Sol (rank 289) – OpenAI GA Sep 29 DevDay; Sol upgrade for coding/computer-use/pro work at ~1/5 Astra price (pricing unconfirmed); API + Work + Codex; 6.1 Astra scrapped pre-launch over safety; Ultrafast tier + Pro 500 + Dots (Astra-powered agent product, not a model) same day
- Added IQuest-Q1 (rank 290) – IQuest Sep 30; 320B/15B MoE (256 experts, 8 active) 512K text-only; open safetensors HF + SGLang/vLLM Docker; Claude Code + Codex CLI parsers; license to verify; early-stage accuracy caveats; ~160GB Q4
- Added K2-Horizon-MoVA-36B-A4B (rank 291) – IFM Sep 29 Apache 2.0; 36B/4B MoE MoVA attention native 512K; release benches GPQA 80.8 / TB2.1 58.6 / Tau3-Banking 26.8; ~18GB Q4
- CSV rank count now 291 (+3); data.json v2026-09-30; parse VERIFIED_AT/DATA_AS_OF → Sep 30

## Sep 29, 2026 — DevDay-day gap-fill: Sonnet 5.5, Holo4 family, Step 5 Preview
- Added Claude Sonnet 5.5 (rank 284) – Anthropic GA Sep 28; 30% faster than Sonnet 5, up to 30% less/task; coding + computer-use + visual; AWS/GCP/Azure; Haiku 5.5 coming weeks; pricing unconfirmed
- Added Holo4-27B (rank 285) – Hcompany Sep 28; 27B dense computer-use agents; open weights HF (BF16/FP8/NVFP4/GGUF); license to verify; ~14GB Q4
- Added Holo4-35B-A3B (rank 286) – Hcompany Sep 28; 35B/3B MoE computer-use agents; same HF weight formats; ~18GB Q4
- Added Holotron4 Nano (rank 287) – Hcompany Sep 28; updated small companion to Holo4; specs thin
- Added Step 5 Preview (rank 288) – StepFun announced Sep 20 per BenchLM; details thin
- Noted but NOT added: GPT-6.1 Astra (scrapped pre-DevDay over safety, WSJ/NYT Sep 28), DevDay agent "o" (unconfirmed leaks), JEV-27B + CLM-8B (decision-only, no coding benches), Gemini TTS/Live + GPT-Live-1 (voice/audio, out of coding scope)
- CSV rank count now 288 (+5); data.json v2026-09-29; parse VERIFIED_AT/DATA_AS_OF → Sep 29

## Sep 27, 2026 — This-week gap-fill: K2.8 Preview, Omni-Flash, Xing4.0, M3.1-Flash-Preview
- Added Kimi K2.8 Preview (rank 280) – Moonshot long-horizon/agent-swarm line, listed Sep 11 alongside Atria Dawn; weights/license unconfirmed, secondary source only
- Added Qwen3.8-Omni-Flash (rank 281) – Alibaba multimodal Omni-Flash Sep 18 per Sep 25 roundup; HF repo/ctx/bench unverified
- Added Xing4.0-29B-A4B (rank 282) – XingChen-AGI Apache 2.0 ungated HF Sep 24; 29B/4B MoE 256K→512K, Ascend/MindSpore, mHC + MLA + MTP; vLLM/SGLang PRs unmerged, use prebuilt Docker; ~15GB Q4
- Added M3.1-Flash-Preview (rank 283) – MiniMax quiet Sep 27 inside MiniMax Code only, gated API, no card/bench/price
- Refreshed Kimi K2.6 (rank 13) released Jul 27 → Sep 24 per Moonshot Sep 24 release coverage (4k tool-call demo, HF modified MIT)
- CSV rank count now 283 (+4); data.json v2026-09-27; parse VERIFIED_AT/DATA_AS_OF → Sep 27

## Sep 23, 2026 — Frontier wave Sep 12-22: Grok 4.7, GPT-6 Sol/Luna, Opus 5.5, MiMo-V2.6, AliceAI 80B, Atria Dawn
- Added Grok 4.7 (rank 271) – xAI GA Sep 21 2026 (delayed past ~Sep 12); $2/$6 + $0.50 cache; fast variant 2x speed at 2x price; closed weights
- Added GPT-6 Sol (rank 272) – OpenAI GA Sep 22 2026; $2/$10; API/Codex/ChatGPT/Copilot; ~50% below GPT-5.6 promo; closed weights
- Added GPT-6 Luna (rank 273) – OpenAI GA Sep 22 2026; $0.10/$0.50 + $0.01 cache; cheapest GPT-6; closed weights
- Added Claude Opus 5.5 (rank 274) – Anthropic GA Sep 22 2026; $4/$20 + $0.20 cache (20% cut); secondary-only claims TB4.0 66.4% + GDPval 1846 kept in notes, NOT in TB2.1 column (cross-harness gate)
- Added MiMo-V2.6-Pro (rank 275) – Xiaomi MIT Sep 21 2026; 1.02T/42B 1M multimodal; AA 46 top open-weight; $0.435/$0.87; ~510GB Q4
- Added MiMo-V2.6-Flash (rank 276) – Xiaomi MIT Sep 21 2026; 309B/15B; $0.14/$0.28; ~155GB Q4
- Added MiMo-V2.6-Distill-Qwen-9B (rank 277) – Xiaomi MIT Sep 21 2026; SFT of Qwen3.5-9B; SWE-Pro 44.6% vendor SFT claim in correct column; ~6GB Q4
- Added AliceAI-Foundation-80B-A3B (rank 278) – Yandex Apache 2.0 ungated HF Sep 21 2026; 80B/3B hybrid MoE; 262K ctx; ~40GB Q4
- Added Atria Dawn Preview (rank 279) – Preview Sep 12 2026; details thin; secondary source only
- CSV rank count now 279 (+9); data.json regenerated v2026-09-23 with released dates 2026-09-12..2026-09-22
- Frontend: Explorer virtualized single-column list replaced with responsive grid (all result sizes); hardware tiers added (4xPro6000 384GB, Mac Studio M5 512GB/2TB, Vera Rubin NVL72); vite setupFiles .js->.ts; VERIFIED_AT/DATA_AS_OF Sep 23

## Sep 15, 2026 — Deep audit sync: Koa, V4.1 Flash pricing, Astra enrichment, Grok delay
- Added Salesforce Koa (rank 268) – enterprise agentic CRM model announced 15 Sep 2026; post-trained Nemotron 3 Super base; Salesforce-hosted pilot; GA winter 2026; specialized; weights controlled
- Updated DeepSeek V4.1 Flash (rank 256) pricing to peak $0.30/$1.20 off-peak $0.15/$0.60; INR updated to ₹28.54/₹114.14; license note added for peak/off-peak and cache-hit
- Enriched GPT-6 Astra (rank 254) license with DeepSWE v1.1 74.1% vendor and Critical cyber threshold note
- Marked Grok 4.7 delayed – missed ~Sep 12 target as of 15 Sep; additional RL needed; roadmap notes added to ai_model_tracker_aug29_2026.md
- Updated README verification date to Sep 15 2026; ai_model_tracker changelog appended
- CSV rank count now 268 (+1); data.json will be regenerated

## Sep 16, 2026 — Stealth + fully-open additions (Union Alpha, ZGCM-1)
- Added Union Alpha (rank 269) – stealth preview Sep 16 2026; stealth/union-alpha (OpenRouter) + union-alpha (OpenCode Zen); free for ~1 week; 262K ctx 131K max output text+image in tool calling; anonymous provider; zero-retention claim disputed; no weights/HF; placeholder expiry 2098-12-31; community DeepSWE ~73% unverified – tagged as community not vendor
- Added ZGCM-1 (rank 270) – Zhongguancun Academy 7.39B dense fully open foundation; Apache 2.0; paper arXiv Sep 11 + release Sep 16; weights + checkpoints + 5.44B-row dataset + recipes + W&B logs; hybrid gated SWA 27/32 + 5 global; Muon + FP8 + TWEO ≈585 TFLOP/s/GPU; mid-training 16K→64K→256K MDP; SFT 4.92M ex 10ep + GRPO RL; 256K ctx ~4GB Q4; AIME 2026 75.0% vendor; self-host Free
- CSV rank count now 270 (+2); data.json regenerated with released 2026-09-16 for both

## Sep 14, 2026 — Deep data audit: cross-harness misattribution + unit/column fixes
- Nulled non-TB2.1 scores sitting in the Terminal-Bench (TB2.1) column: r247/248 TB4.0+TB-Science, r249 TB3.0 29.0%, r254 TB4.0 vendor 57.7% (numbers preserved here; TB4.0 57.7% also in r254 license prose)
- Nulled SWE-Pro vendor numbers in the SWE-V column: r196 64.7% (SWE-Pro vendor), r197 72.9% (SWE-Pro vendor); real TB2.1 numbers kept in Terminal-Bench with vendor tags (82%/80%)
- Moved MAI-Thinking-1 r34 AIME26 94.5% from MATH to AIME 2026 column (AIME25 97.0% dropped — AIME 2026 column must hold AIME26); tagged TB cell 46.0% as TB2.0-not-TB2.1
- Fixed Kimi K3 r12 Q4 unit: `~1400G` (grams) → `~1400` (GB, ≈1400GB for 2.8T)
- Fixed North-Micro-Vision r231 column shift: `128K` moved from Price Output INR/1M to Context Window
- Pipeline: `price()` now nulls non-per-Mtok units (`$1.50/1k pages` no longer parses as 1.5 $/Mtok — Cohere Parse 5 r237 prices now null)
- Gates: new `data.test.js` misattribution + price/Q4-unit tests (TB4/SWE-Pro/AIME25 re-entry blocked, per-page-price re-entry blocked)

## Sep 13, 2026 — Fact-check & fix verified issues
- Deleted GLM-5.2 Turbo (ghost row; no primary source confirms existence)
- Fixed DeepSeek V4.1 Flash: 763B → 552B backbone; Undisc. → 8B prefill/16B decode; 382 → 280 GB Q4; MoE → Causal Encoder-Decoder (HuggingFace model card)
- Added Sakana SWE-2, Fugu Max, Fugu Ultra v2.0 rows
- Retired Qwen3.8-Max-Preview (merged with Qwen3.8-Max)
- Deduped Nemotron 3.5 Lightning (kept superset row with SWE-V 51.56 / GPQA-D 75.44 + NIM pricing; removed barebones Aug 15 row)
- Moved update notes to this CHANGELOG.md (CSV comment lines caused column-count parse errors on GitHub)
- Final: 267 unique models, ranks 1-267, no gaps/duplicates

## Sep 10, 2026 — Online re-verification
- ONLINE RE-VERIFIED vs api-docs.deepseek.com (V4.1 Flash GA: deepseek-flash $0.15/$0.60 off-peak, $0.30/$1.20 peak, cache-hit $0.003/$0.006; legacy deepseek-v4-flash/vision-exp RETIRED routed to V4.1 Flash billed Flash; V4 Pro routed to V4.1 Flash Sep 14 12:00 Beijing)
- docs.anthropic.com (Fable 5.1/Mythos 5.1 $10/$50 cache $0.25 0.025x; Fable 5 $10/$50 cache $1.00; Opus 5/4.8 $5/$25 cache $0.50; Sonnet 5 $2/$10 standard, Sep 1 rise cancelled)
- ai.google.dev (Gemini 3.8 Flash GA; 3.6/3.7 Flash intro $0.75/$3.75 through Dec 31 2026 then $1.50/$7.50; 3.6 Flash cut to same intro rate)
- llm-releases.com (349 models, latest Sep 4: Astra Pro 1.05M $10/$50 cache $1, Sante 124B/5.1B 262K API-first weights unconfirmed, Ling-Fin weights posted Sep 4 MIT DeepInfra $0.06/$0.18, Astra 1M TB4.0 57.7% OSWorld 72.6% GPQA 96.0%)
- artificialanalysis.ai (v4.3: Fable 5.1 max/xhigh 53 top, Astra max/xhigh 53, best open GLM-5.3 max 45 > K3 max 44 > GLM-Flash 42; 645 models)
- Fixed: rows 6/16/192/193/220 V4 flat $0.435/$0.87/$0.10/$0.20/$0.21 -> off-peak $0.66/$1.98/$0.15/$0.60 + legacy flags; row 104 GPT-OSS-120B Closed -> Apache 2.0; rows 196/197 ctx Unknown -> 1.1M + SWE-Pro 64.7%/72.9% vendor; row 202 3.6 Flash $1.50/$7.50 -> $0.75/$3.75 intro; row 240 Ling-Fin Free -> $0.06/$0.18 weights-posted; rows 255-257 Muse AA 61/62 -> 48 v4.3, Mercury Preview -> GA Sep 8, Astra + TB4.0/GPQA/HLE. Added 258-265: Astra Pro, V4.1 Flash, MiniCPM5-2B, K2 Horizon, Quasar, Sante, Ling-VL (AA Sep 10), Gemini Cyber. Regenerate data.json + frontend/src/data.json from this CSV (single source of truth). Row 259 V4.1 Flash -> MIT open weights (HF deepseek-ai/DeepSeek-V4.1-Flash Sep 10; 552B backbone; 8B prefill/16B decode; 280 GB Q4; Causal Encoder-Decoder; 384 experts; 890 bytes/tok KV; Engram 196B; 48 shards ~510GB FP8; KV-cache compression; vision; routes legacy V4 Flash/Pro).
- Added missing frontier open rows 266 Hy4 preview (Aug 28 Apache 2.0 770B/49B 1M+ TB2.1 85.4 DeepSWE 64.3 $0.834/$2.501 ~385GB Q4) + 267 Qwen3.8-Max base (Aug 13 weights 2.4T/95B TB2.1 86.6 SWE-Pro 67.7 DeepSWE 56.6 $2/$6). Fixed row 12 Kimi K3 license (custom license hid it from open filter — added open-weights flag), row 207 Preview -> Proprietary pending (was miscounted open), row 223 GLM-5.3 -> Custom open-weights-released Aug 27.
- Gap-fill sync vs llm-releases.com (339 models). Added 19 rows: Qwen3.8-Flash (238), Parse 5 (239), Ling-Fin (240), Thomson (241), Hy-MT2 (242), Dots3 (243), LFM2.5-VL (244), Nemotron Lightning (245), Namazu (246), Solar Pro 4 (247), GPT-5.6-Cyber (248), GLM-5.2 Turbo (249), Fable 5.1 (250) + Mythos 5.1 (251) Sep 1 $10/$50 cache $0.25 (75% cut). Split Qwen twins + Status taxonomy. Updated MAI-Thinking-1 (34) → Preview 962B/34.7B 52.8% SWE-Pro; Laguna S 2.1 (208) DeepSWE 40.4% 262K free; Muse Spark 1.2 date Aug 5 verified; DeepSeek Vision TB 83.9/DeepSWE 59.3 filled; dots3 IMO harness nuance flagged; added Qwen0902 (252) TB3 29%/DeepSWE 69.3% + Vision (253). Added Gemini 3.8 Flash (254, Sep 2 $0.75/$3.75 AA 59), Muse Spark 1.3 (255, Sep 2 $1.25/$4.25 AA 61/62), Mercury 2.5 Preview (256, Aug 31 diffusion $0.20/$0.75). See ai_model_tracker_aug29_2026.md §0, §Gap-fill, §7.
- Added Gemini 3.7 Flash (Aug 13, AA Index 56 vs 52 for 3.6 Flash, DeepSWE 49.0% -> 65.3%, AutomationBench 17% -> 30.4%, 340.1 tok/s fastest on AA leaderboard; intro $0.75/$3.75 through Dec 31 2026 then $1.50/$7.50; 3.6 Flash cut to same intro rate). Muse Spark 1.2 (Aug 5, same $1.25/$4.25; AA Index 54/57 xhigh; TB2.1 78% -> 80% independent; 82.9% is Meta-reported not verified; new muse-spark-1.2-contributor tier $0.10/$0.20 in exchange for training-data permission; paired with Muse Code terminal agent). Muse Glimmer 30B (Aug 10, Apache 2.0 open weights, ~15 GB Q4, no AA Index yet, trades wins with Qwen3.6 27B, beats on tool use). Seed 2.1 Turbo (Aug 12, ~$0.43/$2.07 half of Seed 2.1 Pro CNY6/30; no verified benchmarks beyond SciCode 59.8 vendor / Code Arena Frontend rank 8; no open weights). New rows appended at ranks 224-227 pending AA coding-agent re-measurement and composite re-rank.
- Kimi K3 active params corrected to 104B (Kimi K3 License, custom; was 50B/Modified MIT); DeepSeek V4 Flash Max repriced to official $0.14/$0.28; MiniMax M3 license = Modified MIT; KAT-Coder-Pro V2.5 repriced $0.30/$0.30 -> $0.74/$2.96 (StreamLake); added Qwen3.8-27B (dense 27B, Apache 2.0, 262K, LCB 90.3/TB 73.0, $0.45/$3.20), DeepSeek V4 Pro 0813 (GA Aug 13, TB2.1 87.9%, $0.435/$0.87), Nemotron 3.5 Lightning (31.6B/3.6B, OpenMDW-1.1, 1M), Ling 3.0 Tiny (7.9B/~1.3B, MIT, 262K, $0.06/$0.18 post-promo). GLM-5.3 added (Aug 14, 743B/40B, TB2.1 88.2, HLE-tools 62.5, API-only, weights promised ~2 wks).
- Added A.X K2 (SK Telecom, 688B/33B, Apache 2.0, 256K ctx) - Korea's sovereign model; AIME26 97.1 (best open), LCB v6 84.0, GPQA 85.6, HLE 27.8," BrowseComp 9.3; trained FP8 on 512 B200. Kimi K3 independently verified #3 on AA Intelligence Index (57) - first open-weight in global top 3; weights confirmed on HF (~1.56 TB). Qwen3.8-Max (2.4T) open weights confirmed "next week" (Aug 2)", no repo/license yet. All new scores are vendor-reported.
- Inkling-Small (Jul 30) now has scores - beats Inkling (77.6% SWE). K-EXAONE 2.0 = 750B/37B, Korea's largest open model; SWE 80.6% / TB 2.1 64.0% (thinking). openPangu-2.0-Pro = Ascend-native MoE; LCB 85.7% & SWE 68.5% are thinking mode (non-thinking: 74.5 / 66.8). DeepSeek V4 Flash -0731 = official release, agent-capability upgrade, native Responses API + Codex; Terminal-Bench 2.1 82.7%. All new scores are vendor-reported.
- GLM-5.2 Turbo: UNCONFIRMED - no primary Z.ai source (HF, docs, pricing) confirms this model; skip adding.

## Aug 29-30, 2026 — Gap-fill sync vs llm-releases.com (339 models). Added 19 rows: Qwen3.8-Flash (238), Parse 5 (239), Ling-Fin (240), Thomson (241), Hy-MT2 (242), Dots3 (243), LFM2.5-VL (244), Nemotron Lightning (245), Namazu (246), Solar Pro 4 (247), GPT-5.6-Cyber (248), GLM-5.2 Turbo (249), Fable 5.1 (250) + Mythos 5.1 (251) Sep 1 $10/$50 cache $0.25 (75% cut). Split Qwen twins + Status taxonomy. Updated MAI-Thinking-1 (34) → Preview 962B/34.7B 52.8% SWE-Pro; Laguna S 2.1 (208) DeepSWE 40.4% 262K free; Muse Spark 1.2 date Aug 5 verified; DeepSeek Vision TB 83.9/DeepSWE 59.3 filled; dots3 IMO harness nuance flagged; added Qwen0902 (252) TB3 29%/DeepSWE 69.3% + Vision (253). Added Gemini 3.8 Flash (254, Sep 2 $0.75/$3.75 AA 59), Muse Spark 1.3 (255, Sep 2 $1.25/$4.25 AA 61/62), Mercury 2.5 Preview (256, Aug 31 diffusion $0.20/$0.75). See ai_model_tracker_aug29_2026.md §0, §Gap-fill, §7.

## Aug 16, 2026 — Added Gemini 3.7 Flash (Aug 13, AA Index 56 vs 52 for 3.6 Flash, DeepSWE 49.0% -> 65.3%, AutomationBench 17% -> 30.4%, 340.1 tok/s fastest on AA leaderboard; intro $0.75/$3.75 through Dec 31 2026 then $1.50/$7.50; 3.6 Flash cut to same intro rate). Muse Spark 1.2 (Aug 5, same $1.25/$4.25; AA Index 54/57 xhigh; TB2.1 78% -> 80% independent; 82.9% is Meta-reported not verified; new muse-spark-1.2-contributor tier $0.10/$0.20 in exchange for training-data permission; paired with Muse Code terminal agent). Muse Glimmer 30B (Aug 10, Apache 2.0 open weights, ~15 GB Q4, no AA Index yet, trades wins with Qwen3.6 27B, beats on tool use). Seed 2.1 Turbo (Aug 12, ~$0.43/$2.07 half of Seed 2.1 Pro CNY6/30; no verified benchmarks beyond SciCode 59.8 vendor / Code Arena Frontend rank 8; no open weights). New rows appended at ranks 224-227 pending AA coding-agent re-measurement and composite re-rank.

## Aug 15, 2026 — Kimi K3 active params corrected to 104B (Kimi K3 License, custom; was 50B/Modified MIT); DeepSeek V4 Flash Max repriced to official $0.14/$0.28; MiniMax M3 license = Modified MIT; KAT-Coder-Pro V2.5 repriced $0.30/$0.30 -> $0.74/$2.96 (StreamLake); added Qwen3.8-27B (dense 27B, Apache 2.0, 262K, LCB 90.3/TB 73.0, $0.45/$3.20), DeepSeek V4 Pro 0813 (GA Aug 13, TB2.1 87.9%, $0.435/$0.87), Nemotron 3.5 Lightning (31.6B/3.6B, OpenMDW-1.1, 1M), Ling 3.0 Tiny (7.9B/~1.3B, MIT, 262K, $0.06/$0.18 post-promo). GLM-5.3 added (Aug 14, 743B/40B, TB2.1 88.2, HLE-tools 62.5, API-only, weights promised ~2 wks).

## Aug 3, 2026 — Added A.X K2 (SK Telecom, 688B/33B, Apache 2.0, 256K ctx) - Korea's sovereign model; AIME26 97.1 (best open), LCB v6 84.0, GPQA 85.6, HLE 27.8," BrowseComp 9.3; trained FP8 on 512 B200. Kimi K3 independently verified #3 on AA Intelligence Index (57) - first open-weight in global top 3; weights confirmed on HF (~1.56 TB). Qwen3.8-Max (2.4T) open weights confirmed "next week" (Aug 2)", no repo/license yet. All new scores are vendor-reported.

## Jul 31, 2026 — Inkling-Small (Jul 30) now has scores - beats Inkling (77.6% SWE). K-EXAONE 2.0 = 750B/37B, Korea's largest open model; SWE 80.6% / TB 2.1 64.0% (thinking). openPangu-2.0-Pro = Ascend-native MoE; LCB 85.7% & SWE 68.5% are thinking mode (non-thinking: 74.5 / 66.8). DeepSeek V4 Flash -0731 = official release, agent-capability upgrade, native Responses API + Codex; Terminal-Bench 2.1 82.7%. All new scores are vendor-reported.

## Oct 11, 2026 — Historical README log archive (moved from README.md during audit cleanup)

Moved verbatim from the root README top. Entries dated Aug 19 – Sep 26, 2026; superseded by `coding_benchmarks.csv` (302 rows, data as of Oct 8, 2026). Kept for provenance only — do not quote scores without re-checking.

### Sep 2026 quote blocks (Sep 23 / Sep 15 / Sep 2 / Sep 1)

> **Sep 23, 2026 Frontier Wave (ranks 271-279, fact-checked via live search Sep 23)**
> - **Grok 4.7** (xAI, GA Sep 21, $2/$6 + $0.50 cache, fast 2x variant) — was delayed past ~Sep 12, now shipped.
> - **GPT-6 Sol / Luna** (OpenAI, GA Sep 22, $2/$10 and $0.10/$0.50) — ~50% below GPT-5.6 promo, on API/Codex/ChatGPT/Copilot.
> - **Claude Opus 5.5** (Anthropic, GA Sep 22, $4/$20 + $0.20 cache) — secondary-only TB4.0 66.4% claim kept in notes, NOT in the TB2.1 column.
> - **MiMo-V2.6-Pro / Flash / Distill** (Xiaomi, MIT Sep 21) — Pro 1.02T/42B at **AA 46 (v4.3.2), top open-weight** ($0.435/$0.87); Flash 309B/15B ($0.14/$0.28); Distill 9B SFT with SWE-Pro 44.6% vendor claim in the correct column.
> - **AliceAI Foundation 80B** (Yandex, Apache 2.0 ungated Sep 21, 80B/3B, 262K) + **Atria Dawn Preview** (Sep 12, details thin).
> - Frontend sync: Explorer virtualized list → responsive grid, hardware tiers added (4×Pro 6000 384GB, Mac Studio M5, Vera Rubin NVL72), `VERIFIED_AT`/`DATA_AS_OF` → Sep 23, `data.json` v2026-09-23 (279 models, 173 dated).

> **Sep 15, 2026 Deep Audit Sync**
> - **Salesforce Koa** added rank 268 — Nemotron 3 Super post-train for Agentforce CRM workflows, Salesforce-hosted pilot announced Sep 15, GA winter 2026, weights controlled, vendor claims 3× fewer errors on internal CRM Bench.
> - **DeepSeek V4.1 Flash** pricing completed: peak $0.30/$1.20, off-peak $0.15/$0.60, INR ₹28.54/₹114.14, cache $0.003/$0.006; architecture 552B MoE CED, KV-compression.
> - **GPT-6 Astra / Astra Pro** enriched: DeepSWE v1.1 74.1%, Critical cyber threshold note, TB4.0 57.7% / OSWorld 72.6%.
> - **Grok 4.7 delayed** (missed ~Sep 12); 4.8 ~2.5T new C++ stack in training → RL next.
> - Frontend sync: `VERIFIED_AT`/`DATA_AS_OF` updated to Sep 15, `data.json` regenerated 268 models, Tracker tab fact-checked Sep 15 with Koa & Grok entries.

> **Sep 2, 2026 Sync vs llm-releases.com (343 models Sep 2, 35 new/30d) + Anthropic Sep 1 + Meta/Google Sep 2:** **Split Qwen3.8-Flash (Available API, Proprietary $0.15/$0.47, 1M) vs Flash-Next (Preview weights, Qwen Com 1.0, 262K→1M)** — was conflated. **17 models added:** Parse 5 (Cohere 2.3B $1.50/1k pgs), Ling-3.0-flash-Fin (124B/5.1B finance free), Thomson (TR legal Preview), Hy-MT2-30B-A3B (MT), Dots3-Note Preview (280B/16B 512K), LFM2.5-VL-3B (3.1B edge), Nemotron 3.5 Lightning (31.6B/3.6B), Namazu (Sakana JP), Solar Pro 4 (524K), GPT-5.6-Cyber, **Fable 5.1/Mythos 5.1** (Sep 1, $10/$50 + $0.25 cache), **Qwen3.8-Max-0902** (Sep 2, TB3 29%/DeepSWE 69.3%), **Gemini 3.8 Flash** (Sep 2, 1M $0.75/$3.75 AA 59 pre-v4.3.2), **Muse Spark 1.3** (Sep 2, 1M $1.25/$4.25 — ⚠️ launch AA 61/62 superseded by v4.3 re-score **48**), **Mercury 2.5 Preview** (Aug 31 diffusion 260K $0.20/$0.75). GLM-5.2 Turbo reconciled. Added **§0 Methodology + §7 Changelog + Status** per `llm-releases.com/methodology`. See `ai_model_tracker_aug29_2026.md` §2 + §Gap-fill + `coding_benchmarks.csv:238-256`.

> **Sep 1, 2026 Live Cross-Check Updates (historical — AA figures pre-v4.3.2):** GLM-5.3 weights released **Aug 27** (not Aug 28); HF license shows "other" — Reuters >$10B review gate **unconfirmed**. **Qwen3.8-27B AA Index = 52** independent. **MAI-Code-1-Flash is closed-weight API-only** — remove from local lists. Added models: Qwen3.8-Max (AA 58), Qwen3.8-Flash-Next, MiniMax M3, Kimi K2.7-Code, Laguna S 2.1, Muse Glimmer (AA 35), Ornith-1.5-397B, Apodex 1.1-mini. See `ai_model_tracker_aug29_2026.md` §2b and `single_user_india_local_ai.md` Post-Session Update.


---

## 🆕 Last Update — Sep 2, 2026 (synced to llm-releases.com 339) [HISTORICAL]

> **Historical section (Aug 29–Sep 2, 2026).** Preserved for provenance — the CSV (now 299 rows, data as of Oct 5, 2026) is authoritative. Picks like "V4 Flash 0731 / V4 Pro 0813 as current" and AA scores here predate the v4.3.2 re-scores; do not mix versions.

### Sep 2 Gap-fill vs llm-releases.com — 12 models + Fable 5.1 + taxonomy split 🆕

**Synced to `llm-releases.com` catalog (Sep 2, 339 models, 35 new/30d, methodology `detection→extraction→validation→human review→audit log`) + Anthropic Sep 1.** Local was missing doc-VLM, MT, legal/cyber verticals and conflated Qwen twins. Now also **Sep 1 frontier Fable 5.1** added at §2 top.

- **Split:** `Qwen3.8-Flash` (**Available / Proprietary, 1M, $0.15/$0.47/$0.016**) vs `Qwen3.8-Flash-Next` (**Preview / Qwen Community 1.0, 262K→1M, ~111 GB Q4**) — distinct rows `llm-releases.com/models/qwen3-8-flash` vs `...flash-next`. Local previously conflated as one entry `ai_model_tracker_aug29_2026.md:Qwen3.8-Flash-Next`.
- **Added 17 models** (`ai_model_tracker_aug29_2026.md: §2 Fable 5.1/Qwen0902/Gemini/Muse/Mercury` + `§Gap-fill Sync`, `coding_benchmarks.csv:238-256`): **Fable 5.1/Mythos 5.1** (Sep 1, $10/$50 + **$0.25 cache** → ~25%/45% cheaper, TB-Science 52.6% 2×), **Qwen3.8-Max-0902** (Sep 2, TB3 29%/DeepSWE 69.3%), **Gemini 3.8 Flash** (Sep 2, 1M $0.75/$3.75 AA 59 pre-v4.3.2), **Muse Spark 1.3** (Sep 2, 1M $1.25/$4.25 ⚠️ AA 48 v4.3, not 61/62), **Mercury 2.5 Preview** (Aug 31 diffusion 260K $0.20/$0.75) + **Parse 5** (Cohere 2.3B $1.50/1k pgs), **Ling-3.0-flash-Fin** (124B/5.1B finance), **Thomson** (TR Preview), **Hy-MT2-30B-A3B** (MT), **Dots3-Note Preview** (280B/16B), **LFM2.5-VL-3B** (3.1B), **Nemotron 3.5 Lightning** (31.6B/3.6B SWE-V 51.56), **Namazu** ($0.95/$4), **Solar Pro 4** (524K), **GPT-5.6-Cyber**. `GLM-5.2 Turbo` reconciled as **Available API tier** $1.99/$6.16.
- **Follow-up updates:** **Laguna S 2.1** detailed (118B/8B 262K 70.2% TB2.1 /40.4% DeepSWE, free `poolside/laguna-s-2.1:free`), **MAI-Thinking-1** promoted `Upcoming→Preview` (Aug 12, 962B/34.7B 52.8% SWE-Pro /46.0% TB2.0, Foundry — `csv:34`), **DeepSeek V4 Flash Vision** benchmarks filled (83.9/59.3/57.7, 1.05M — `csv:253`), **Muse Spark 1.2 date verified Aug 5** (not Aug 6), **dots3-note IMO 42/42 = internal harness branch**.
- **Taxonomy:** Added `Status` (Available/Preview/Retired etc.) + `§0 Methodology` + `§7 Changelog` (append-only) aligned to `llm-releases.com/methodology` + `.../changelog`. All new cards carry `Source: llm-releases.com/models/<slug> → primary`.

*Local differentiator retained:* India ₹ pricing + Q4/HW fit + tok/s + 5yr TCO + Scale-standardized deltas — not in llm-releases.com.

---

---

## 🆕 Last Update — Aug 19-30, 2026 (verified) [HISTORICAL]

> **Historical section (Aug 19–30, 2026).** Preserved for provenance — the CSV (now 299 rows, data as of Oct 5, 2026) is authoritative and supersedes picks and scores below.

### Ornith-1.5 family — Aug 19, 2026 (MIT, HF leaderboard-listed) ⭐⭐
**DeepReinforce / Ornith** (`ornith-ai` on HF) — three MIT-licensed open-weight variants, all 262K → ~1M YaRN. **3-stage self-improving RL:** task generation + scaffold + rollout jointly optimized via GRPO (extends Ornith-1.0's 2-stage). 397B base: `qwen3_5_moe` (Qwen3.5 MoE base). No public API — self-host only.

| Variant | Q4 size | SWE-bench Verified | TB 2.1 (Terminus-2) | SWE-bench Pro | DeepSWE | Toolathlon |
|---|---|---|---|---|---|---|
| **Ornith-1.5-397B** 🆕 | ~244 GB | **86.0% #1 HF** | **86.1% #5 HF** | **65.1%** | **56.0%** | 71.2% |
| **Ornith-1.5-35B-A3B** 🆕 | ~22 GB | **79.0%** | **67.8%** | **59.6%** | 22.0% | 48.7% |
| **Ornith-1.5-9B** 🆕 | ~6 GB | **70.6%** | **46.2%** | **47.5%** | — | 41.2% |

⚠️ Partial verification: HF leaderboard listings for 397B at #5 TB 2.1 (86.1) and #1 SWE-bench Verified (86.0) — but uploaded by an HF Staff member (not fully independent). 35B and 9B scores are purely self-reported. No LiveCodeBench. Generation leap: 397B TB 2.1 77.5→86.1, DeepSWE 8→56. `ornith.ai/ornith_1_5.html`

### Alibaba Qwen3.8-Flash-Next — Aug 26 (Qwen4 architecture preview) ⭐⭐
**Qwen4ExpForConditionalGeneration** (qwen4_exp) — experimental preview of Qwen4 architecture. **180B total** (125B main + 51B N-gram embedding + 4B MTP) / **~6B active**. **48 layers** in 12 blocks: 3× Gated DeltaNet (linear) + 1× QSA (full MQA attention, 2048-token budget) per block. **512 experts, 10 routed + 1 shared.** Multimodal (vision tower: 1152-hidden, 27-layer, 16 heads). **262K native → 1M YaRN.** `Qwen/Qwen3.8-Flash-Next` on HF + FP8/GGUF variants. **Qwen Community 1.0** (similar to Apache 2.0, attribution + revenue trigger for hosted MaaS). QwenCloud API: use **Qwen3.8-Flash** (productionized -Next) at **$0.15/$0.47 per Mtok** ($0.016 cached).

**Vendor benchmarks (Claude Code harness):**

| Benchmark | Flash-Next | Qwen3.8-27B | V4 Flash 0731 | Opus 4.6 Max |
|-----------|:-----------:|:-----------:|:-----------:|:-----------:|
| SWE-bench Pro | **62.5%** | 61.7% | 56.0% | 53.4% |
| DeepSWE 1.1 | **58.7%** | 42.2% | 54.4% | — |
| LiveCodeBench v6 | **91.9%** | 90.3% | 90.6% | 88.8% |
| SWE Multilingual | **81.0%** | 73.8% | — | 77.5% |
| Toolathlon Verified | **73.5%** | 67.1% | 70.3% | — |
| GPQA Diamond | **91.7%** | 89.2% | 90.8% | 91.3% |

~111 GB Q4_K_XL (Unsloth GGUF). **Needs 4×5090 (128GB) or 2×Pro 6000 (192GB) — 111 GB exceeds a single 96GB card (offload only there), and exceeds 3×5090 (96GB).** No Scale/AA/BenchLM independent verification yet. **Highest-priority new addition** to router MVP.

### Apodex 1.1-mini — Aug 24, 2026 (Apache 2.0, open weights)
**Apodex AI** (Tianqiao Chen) released open-weight **35B-A3B mini** built on Qwen3.5-35B-A3B with **PIVOT-RL** training. 397B flagship is closed (API-only on platform.apodex.ai, free during campaign). **Apache 2.0** weights: `apodex/Apodex-1.1-mini` on HF + FP8/NVFP4/GPTQ-Int4 quants.

Self-reported benchmarks: SWE-bench Verified **77.7%**, Terminal-Bench 2.1 **70.8%**, APEX-Agents Agent Team 27.7 (vs 1.0's 15.4), GDPVal 70.7. ⚠️ **No independent verification** — all numbers self-reported; even competitor benchmarks are Apodex's own internal reproductions.

### Microsoft MAI-Code-1.1-Flash — Aug 11 (GitHub Copilot default)
**138B total / 5B active** sparse MoE, **256K context**, multimodal (text+image → text). Deployed as **GitHub Copilot default small model** replacing 1.0. 75% cheaper than MAI-Code-1-Flash. Open weights on `github.com/microsoft/MAI-Code` (no public HF). **SWE-bench Verified 72.6%, Terminal-Bench 2.1 62.9%** (+22% vs 1.0 on TB2.1) on same VS Code production harness. ~70 GB est. Q4. Per-model API pricing TBD; Copilot list: $0.20/$0.02/$1.20 per Mtok.

### Cohere Labs North-Micro-Vision-Instruct — Aug 12 (2.4B VLM, Apache 2.0)
**2.4B dense** = 400M SigLIP 2 vision encoder + 2B LM (Command A+ arch, 28L, GQA). **Apache 2.0**, ~5 GB BF16. **DocVQA 0.921** (top among compared models), **ChartQA 0.808**, RefCOCOavg 0.732. 128K LM context. Not a coding model — tracked for North family completeness alongside North-Mini-Code-1.0 (30B/3B MoE).

### Tencent Hunyuan Hy4 preview — Aug 28 (Apache 2.0)
**770B total / 49B active** MoE (78L: 1 dense +77 MoE, 256 routed +1 shared, top-8 active), Gated DSA, 1 native MTP (10B/0.7B), **1M+ ctx**, `tencent/Hy4-preview` + `Hy4-preview-FP8` on HF/ModelScope/GitCode/CNB. **Apache 2.0** (Hy3 was community license until July). API `TokenHub + OpenRouter` **$0.834 / $2.501 per Mtok** (¥6/¥18), free 2 wks on WorkBuddy/CodeBuddy/Yuanbao/ima.

Vendor-reported (Tencent appendix, `benchlm.ai/models/hy4-preview`):
- **Terminal-Bench 2.1 85.4%** — tie **Claude Opus 5 85.4%**, +14.6 vs Hy3 70.8, -2.8 vs GLM-5.3 88.2
- **DeepSWE 64.3%** — **+36.3 vs Hy3 28.0** (generation leap)
- **SWE-bench Pro 65.7%**, **SWE Multilingual 82.9%**, **Toolathlon-Verified 74.1%** (ahead Qwen3.8-Max, Sol), **APEX-Agents 37.1%** (~K3 37.2%)
- Internal blind eval 163 experts ×203 tasks: **2.99/4.00** vs GLM-5.3 2.92 (46.8%/12.8%/40.4%) vs K3 2.94 (51.2%/7.9%/40.9%) — narrow wins, Tencent-run, not independent.

Doubles Hy3 params (295B/21B 256K → 770B/49B 1M). ~385 GB at Q4 — needs 8×96 GB node, data-center class.

### Z.ai GLM-5.3 — weights released Aug 28
Launched Aug 14 as 743B/40B text-only flagship (TB2.1 88.2, DeepSWE 66.9, CyberGym 84.5, HLE 62.5, $1.40/$4.40) **API-only for 2-week safety review**. **Released Aug 28** `zai-org/GLM-5.3` — 141 shards **~756 GB** (FP8 alongside BF16), 256 routed /8 active, 1,048,576 max pos, vLLM/SGLang. **Custom Z.ai license** (not MIT): >$10B/12-mo group revenue → Z.ai security review before commercial use. Different from GLM-5.3-Flash MIT and GLM-5.2 MIT.

### Z.ai GLM-5.3-Flash (= Ox Alpha) — Aug 26 (MIT, verified)
**320B/18B** MoE (45L hybrid KDA linear + NoPE sparse MLA, 8/288 experts), **1,048,576 ctx** (131K out), **first natively multimodal GLM-5** (text+image+video in). **MIT** `zai-org/GLM-5.3-Flash`, **~306 GiB FP8** → 8-GPU Hopper min (~160 GB Q4). **$0.15/$0.50/$0.03 cached**, promo halves to **Sep 9**. **AA Index 57 (v4.1.1)** (= Opus 4.8 at the time; v4.3.2 re-scores Flash to 42 — do not mix index versions). Vendor TB2.1 84.3 / DeepSWE 63.4 / Automation 48.8. Ran 6 days as anonymous `stealth/ox-alpha` on OpenRouter/OpenCode, ~42T tokens, entirely on **Chinese-made AI chips** via custom SGLang (3× efficiency claim).

### IBM Granite 4.2 — Aug 25 (Apache 2.0)
Dense decoder-only reasoning LLMs with native CoT + multi-stage agentic RL: **3B** (40L/2560), **8B** (40L/4096), **30B** (64L/4096), GQA, RoPE theta 10M, SwiGLU, **131K base →512K** extended, BF16. 8B/30B trained for tool/code/terminal/web in sandboxes. All Apache 2.0, HF + quantized variants live.

---

---

## Fact-Check Status (Aug 29-30)

**Confirmed via live search Aug 29-30:**

**Verified added this session:**
- **Qwen3.8-Flash-Next** (Aug 26): HF `Qwen/Qwen3.8-Flash-Next` live (Aug 24 created, Aug 26 release), Qwen Community 1.0 license, benchmarks confirmed from HF model card. Self-reported: SWE Pro 62.5%, DeepSWE 58.7%, LCB 91.9%, Toolathlon 73.5%. Qwen3.8-Flash API at $0.15/$0.47 on QwenCloud (official pricing page). Unsloth GGUF ~111 GB Q4_K_XL.
- **MAI-Code-1.1-Flash** (Aug 11): microsoft.ai model card + blog confirmed, SWE Verified 72.6%, TB2.1 62.9%. GitHub Copilot default since Aug 11. Pricing from Copilot docs: $0.20/$1.20 per Mtok. No public HF repo (only github.com/microsoft/MAI-Code).
- **Ornith-1.5 family** (Aug 19, DeepReinforce AI): HF `ornith-ai/Ornith-1.5-{9B,35B-A3B,397B}` live, MIT license, all with Q4_K_M GGUF. 397B at **TB 2.1 #5 (86.1)** on harborframework leaderboard, **#1 (86.0)** on SWE-bench Verified leaderboard — partial third-party verification (HF Staff uploaded). Self-improving 3-stage RL. No public API.
- **Apodex 1.1-mini** (Aug 24, Apodex AI / Tianqiao Chen): HF `apodex/Apodex-1.1-mini` live, Apache 2.0, Qwen3.5-35B-A3B base, PIVOT-RL training. Self-reported SWE Verified 77.7%, TB 2.1 70.8%. No independent verification. Free campaign on platform.apodex.ai.
- **Ling 3.0 Flash Fin** (Aug 27, inclusionAI): API-only, finance-specialized, 124B/5.1B, free on OpenRouter. No weights on HF.
- **North-Micro-Vision-Instruct** (Aug 12): HF `CohereLabs/North-Micro-Vision-Instruct` confirmed, Apache 2.0, ~4.99 GB BF16, DocVQA 0.921, ChartQA 0.808.
- **GLM-5.2 Turbo**: **UNCONFIRMED** — single TechPillow blog post only. No Z.ai primary source (HF, docs.z.ai, pricing page) confirms this model. Benchmarks cited (TB 81.0, SWE Pro 62.1) match GLM-5.2 base scores. **Not added to any table.**

**Minor date corrections:**
- DeepSeek V4 Flash Vision: **Aug 21 not Aug 24** (LLM Gateway: released Aug 21, added Aug 27)
- Grok 4.6 release: **Aug 6 not Aug 12** (LLM Gateway: released Aug 6, added Aug 12)

**Held from prior:** GLM-5.3-Flash MIT confirmed (HF zai-org/GLM-5.3-Flash Aug 25), Sol $4/$20 ≥Nov 21 (OpenAI docs, Reuters), DeepSeek peak/off-peak (api-docs.deepseek.com), Gemini $0.75→$1.50 Jan 1 2027 (blog.google), Jalapeño 700W/216GiB (openai.com), Apple M6 ships Sep 22 (apple.com/newsroom), Rubin/Helios specs (nvidia.com/amd.com).

*Sources: `Qwen/Qwen3.8-Flash-Next` HF, `Qwen/Qwen3.8-Flash-Next-GGUF` Unsloth, `qwencloud.com/models/qwen3.8-flash` pricing, `microsoft.ai/pdf/MAI-Code-1.1-Flash-Model-Card.PDF`, `microsoft.ai/news/mai-code-1-1-flash-br-better-faster-at-a-quarter-of-the-cost/`, `github.com/microsoft/MAI-Code`, `CohereLabs/North-Micro-Vision-Instruct` HF, `ornith.ai/ornith_1_5.html`, `ornith-ai/Ornith-1.5-397B` HF, `huggingface.co/datasets/harborframework/terminal-bench-2.1` (Ornith 397B #5), `huggingface.co/datasets/SWE-bench/SWE-bench_Verified` (Ornith 397B #1), `apodex/Apodex-1.1-mini` HF, `www.apodex.com/blog/apodex-1-1-scaling-agentic-intelligence-for-complex-work`, `arxiv.org/abs/2608.23283`, `platform.apodex.ai/docs/pricing`, `techpillow.co/blog/zai-glm-52-turbo` (sole Turbo source, NOT confirmed).*

*Generated: Aug 29-30, 2026. All figures are planning estimates, not vendor quotes.*

---

---

## Chat Summary — Sep 26, 2026 (Best Open Coding + V4.1 HW Sizing)

### 1. Best open-source coding (catalog 279, 159 open)
- Highest TB: DeepSeek V4.1 Flash MIT TB 90.6 / DeepSWE 74.2
- Best verified MIT: Ornith-1.5-397B TB 86.1 / SWE-V 86.0 (#1 HF) / SWE-Pro 65.1 — 5-run Harbor+OpenHands
- Best Apache 2.0: Tencent Hy4 770B/49B TB 85.4 / DeepSWE 64.3 / SWE-Pro 65.7
- Best AA composite: MiMo-V2.6-Pro MIT 1.02T/42B AA 46 (v4.3.2) #1 open, TB 89.9 / DeepSWE 71.9
- Practical: Qwen3.8-27B Apache 14GB Q4 TB 73 / LCB 90.3 (1x5090); Flash-Next 111GB LCB 91.9; GLM-5.3-Flash MIT 160GB TB 84.3, AA 42 v4.3.2 (was 57 v4.1.1)

### 2. Online verification
- Ornith: ornith.ai/ornith_1_5.html + huggingface.co/ornith-ai/Ornith-1.5-397B — beats GLM-5.2/V4-Flash-0731, par Opus 4.8
- Hy4: tencent.com Aug 28 + huggingface.co/tencent/Hy4-preview — Apache 2.0 confirmed
- MiMo: artificialanalysis.ai/models/mimo-v2-6-pro AA 46 (v4.3.2) + mimo.mi.com Sep 21 + VentureBeat Sep 22 + Raschka Sep 22
- V4.1: huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash Sep 10 MIT 552B CED 8B/16B 1M; TB 90.6 / DeepSWE 74.2 mini-SWE (commit fb2764a); API $0.15/$0.60 off-peak

### 3. Hard new benchmarks (vendor unless AA/Scale)
- DeepSWE v1.1 indep Oct 2: Spark 1.3 75.4 closed #1, GPT-6.1 Sol 75.22 #2, V4.1-Flash 74.2 tied #3/#1 open, Kimi K3 69.0; Spark speed live 151.6 (was 236.8 launch)
- TB2.1 indep llm-stats: V4.1-Flash 0.906 #1 overall/open; AA top closed Fable 5.1 91.4
- TB4.0 AA harder: Opus 5.5/Astra 59.6 closed; best open GLM-5.3 41.9 (#19), Qwen-Max-0902 38.9, MiMo-Pro 34.9(v), V4-Flash 12.1
- SWE-Pro vendor agg Sep 23: Qwen-Max 67.7 (#5), Hy4 65.7 (#6 best Apache), Ornith 65.1, Flash-Next 62.5; Scale std: open 38.7 vs closed 59.1

### 4. All open @FP16 1M — which machine?
- 159 open ~46.3T params = 92.6TB FP16 + 3-5TB KV = ~98TB
- One-at-a-time: B300 2.1TB fails giants (K3 5.6TB, Max 4.8TB); 1x Rubin 20.7TB / Helios 31TB YES any single
- All-at-once: 5x Rubin (103TB) or 4x Helios (124TB); old 3-rack math was 69 models

### 5. B300 11.7Cr (5.7Cr upfront) @FP16/@FP8?
- FP16: all Q4 yes, FP16 only ~144/159 (fails 15x 1T+); max ~1152B per vera_rubin_all_models.md:421
- FP8: 157/159 fit (fails K3 2.86TB, Max 2.46TB); 1.6T 1.66TB YES
- 288GB = 1x B300, 2.1TB = 8x + NVSwitch (2304GB raw minus overhead)

### 6. tok/s B300 single-user batch=1
- 3B/262K 300-500; 13-18B/1M 40-80 (80-150 short); 40-50B/1M 30-60 Q4; 95-104B/1M 15-30 Q4
- V4.1-FP8 @1M: ~100-180 decode, 1M prefill 60-120s; vendor API 333-400 short-ctx batched, AA 232-243, LithosAI 564-660 optimized

### 7. Cheapest V4.1 8-bit (511GB disk, 614GB VRAM min = x1.2)
- Full resident: 8x Pro 6000 768GB ~3.4-4Cr (cheapest proper) vs 8xH200/GB200 tray
- Offload: 314GB VRAM + 196GB RAM or 307GB + NVMe
- Boot only: 128GB Mac + DwarfStar Q2 340GB SSD-stream single-digit
- 4x Spark 512GB <614GB no; 1x Mac 512GB no stock runner; 6x Spark 768GB yes ~20-40 short; 2x Mac 1TB memory yes but no vLLM/RDMA practical
- M5 Ultra 512GB: 36CPU/80GPU, 1.2TB/s (+50% vs M3U), late Oct >$10k; DwarfStar Q2/Q4 yes, official FP8 no, llama.cpp #28696 draft + Ollama cloud-only; roof 75 tok/s, real 10-20 resident
- 2x M5 Ultra 1TB: fits Q4 resident TP via DwarfStar RDMA, ~20-40 est
