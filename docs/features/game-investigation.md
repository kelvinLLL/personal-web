---
status: active
entrypoints: [/investigation/game]
hard_constraints:
  - 网站内容不进本仓库，这里只有转发规则。
  - Pages 里的目录必须和公开路径一致。
design_notes:
  - 安全头由 Pages 项目自己的 _headers 提供，转发时原样带上。
last_updated: 2026-12-29
---

# 入行前：独立游戏行研

## Goal

让读者在 `/investigation/game` 打开“入行前”，一个帮人选第一款独立游戏做哪一类的静态网站。

## Scope

只转发这一个路径。网站是纯静态页面，不调用主站的接口；封面图从 Steam 的图床加载。

## File Structure

- Cloudflare Pages 项目 `investigation-game` 存放整个网站，放在项目里的 `investigation/game/` 目录下。
- `vercel.json` 把 `/investigation/game` 和它下面的地址转发到 Pages，排在主站 SPA 兜底之前。
- `tests/site-config.test.mjs` 检查这两条规则的目标和顺序。

## Current Design

Pages 会把 `report.html` 跳转成 `report`，把 `index.html` 跳转成目录。目录和公开路径一致，这些跳转才会留在 `/investigation/game/` 里，不会落到主站首页。

网站在“入行前”自己的工作区里构建和发布，更新内容不用改本仓库。只有换路径或换 Pages 项目时，才需要改 `vercel.json`。

## Change Notes

- 2026-12-29 首次挂载。
