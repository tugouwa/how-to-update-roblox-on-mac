# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
- 2026-12-22 · 每天 14:00–18:00（北京时间）不做任何站点工作，18:00 后恢复；工作尽量安排在此窗口之外 — owner's words: "下午两点到六点不要工作。 晚上六点以后你再开始工作" — why: 站长定的作息窗口，长期遵守 (from dijiang:turn_34528ac55d5a4db2b5fe)

## Never do
_(none yet)_

## Product decisions
_(none yet)_

## Open issues
_(none yet)_

## Lessons
- 2026-12-21 · 设计阶段渲染必踩的三处：手机页眉塌陷（长品牌名压成竖排字母）、手机首屏工具落到首屏之下、按钮 hover/active 只用 brightness/位移被判 hairline 无应答。写法：页眉 ≤640px 两行堆叠、手机端工具输入置顶（order 交换）、hover 保填充加 2px 边框生长、pressed 加深填充。 — why: 本站首页 render_draft 六处阻断里四处来自这三类；修复后 check_design 通过，下个站可直接照此写初稿。 (from run_e9de4dc2-0d2-design)
