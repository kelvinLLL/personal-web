---
status: active
entrypoints:
  - /game/pump/
  - /game/gavel/
  - /game/harvest/
hard_constraints:
  - 只发布游戏分发文件，主站不参与游戏渲染。
  - 游戏页面禁止内联脚本和任何外连，试玩记录只留在玩家浏览器里。
  - 已发布的固定版本内容不再改动，改动要发新版本号。
design_notes:
  - 每款原型一个独立目录，结构与过两招相同，只是没有实机演示页。
last_updated: 2026-12-25
---

# 游戏原型试玩

## Goal

三款增量游戏原型各有一个公开入口，陌生人拿到链接就能试玩十分钟：吹到一百万 `/game/pump/`、清空庄园 `/game/gavel/`、还清农场 `/game/harvest/`。

## Scope

每款提供官网首页、稳定试玩入口、更新日志和固定版本。试玩链接可带 `variant`、`seed`、`who` 三个参数，分别是对照版、固定的一局和试玩者编号。游戏不联网，操作记录存在玩家浏览器里，由玩家在结束页导出成文件。原型阶段所有页面都带 `noindex`。

## File Structure

- `frontend/public/game/<名字>/` 为官网首页 `index.html`、`play/`、`changelogs/` 和 `site.css`。
- `versions/<版本>/` 固定该版游戏的页面、脚本、样式，以及它用到的共用引擎、模型代码和 three.js（含许可文件）。
- `vercel.json` 为每个目录配置安全头和静态路由，排在主站 SPA 兜底之前。安全头的规则写成 `/game/<名字>(/.*)?`，带不带结尾斜杠都覆盖。
- `tests/site-config.test.mjs` 检查这三组路由和安全头。

## Current Design

游戏和这些页面都在游戏工作台里维护，不在本仓库开发。工作台的构建脚本按页面实际加载到的文件生成发布包，把内联的 import map 换成相对路径，以满足这里禁止内联脚本的安全策略。`play/` 与最新固定版本是同一页面，靠 `<base>` 指向该版本目录。发布从 `origin/main` 的临时工作区提交，只动上面列出的路径。

## Change Notes

- 2026-12-25 安全头规则改为覆盖目录下的全部地址。原先的 `/:path*` 在严格匹配下不含以斜杠结尾的地址，`/play/` 这类页面上线后没有带上安全策略。

- 2026-12-25 首次挂载三款原型并发布 0.1.0。安全头沿用过两招的策略。
