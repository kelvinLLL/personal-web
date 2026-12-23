---
status: active
entrypoints:
  - /game/wanna-duel/
  - /game/showcase
  - /arena/showcases/
hard_constraints:
  - 只发布游戏分发文件，保留旧展示入口。
design_notes:
  - 游戏主站与发行文件保留独立路由。兼容原站点的试玩链接。
last_updated: 2026-12-23
---

# Arena 项目展示

## Goal

过两招 Wanna Duel? 从 `/game/wanna-duel/` 进入。访客可以直接游玩、看实录、查看更新记录和回到对应版本。

## Scope

保留所有固定版本及旧分享链接的参数。对局、回放和地宫进度保存在页面内存，独立于主站 SPA。原 `/arena/showcases/` 索引及其他游戏保持不变。

## File Structure

- `frontend/public/game/wanna-duel/` 为官网、play、showcases、changelogs 和静态资源。
- `versions/<版本>/` 固定该版游戏入口、脚本、样式、图集与许可。
- `frontend/public/game/showcase/versions/` 保留已分发的原始包。
- `vercel.json` 优先匹配独立站点，旧试玩入口转到新 play 页。

## Current Design

Arena 的游戏工作区维护游戏与网站，从同一份发布清单生成版本日志和录像入口。每次发布增加不可变版本并刷新稳定入口，主站不参与游戏渲染。回滚可恢复前一版的官网和试玩入口。

## Change Notes

- 2026-12-23 过两招 0.15.0 迁入独立目录。保留旧固定地址；十个早期版本在新路径各保留一份镜像，只有入口的 base 路径调整。旧稳定入口临时重定向到新试玩。

- 2026-12-23 从 0.10.1 起，移动方式在开局前选择，局内固定。验收检查选角、重载记忆和 C 键不改变操作方案。

- 2026-12-23 发布 0.10.0。默认 WASD，另支持右键点地，两套都由玩家瞄准。新增大剑士带练及受击前重练，保留 0.9.1 固定入口。

- 2026-12-22 发布 0.9.1。单人默认自动瞄准，键鼠自由瞄准可选。保留 0.9.0 的固定地址。

- 2026-12-22 新增独立的锋境静态入口，保留现有展示页。
- 从 Arena 工作区执行 `npm run release:showcase --workspace @ega/arena-spell-duel`，同步 `dist/game/wanna-duel/` 的官网、实录、日志、稳定入口和本次固定版本。检查线上版本、回放与旧链接参数。
