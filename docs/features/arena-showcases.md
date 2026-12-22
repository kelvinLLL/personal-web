---
status: active
entrypoints:
  - /game/showcase
  - /arena/showcases/
hard_constraints:
  - 只发布游戏分发文件，保留旧展示入口。
design_notes:
  - 静态文件随前端部署，版本路径固定。
last_updated: 2026-12-23
---

# Arena 项目展示

## Goal

访客打开 `/game/showcase` 即可在浏览器里玩锋境，不依赖开发机在线。

## Scope

锋境提供人机、同屏、练习、闯关和 Bot 观战。对局与回放只保存在页面内存中。原 `/arena/showcases/` 索引和忍者对决的版本、视频、正式版及轻量版独立保留。

## File Structure

- `frontend/public/game/showcase/index.html` 指向当前版本。
- `frontend/public/game/showcase/versions/<版本>/` 只包含发布入口、压缩脚本、样式、角色图集和许可证。
- `vercel.json` 将稳定入口、版本入口和静态文件映射在主站通配路由之前。

## Current Design

发行包来自 Arena 仓库的术式对决工作区，由主站原样分发。开局、判定与 Bot 全部在浏览器执行。切换版本只需增加版本目录并更新稳定入口。回退时恢复旧入口。锋境版本通过验收后自动同步静态包，当前版本由入口的 base 指定。更新只涉及当前入口和新增的版本目录。

## Change Notes

- 2026-12-23 从 0.10.1 起，移动方式在开局前选择，局内固定。验收检查选角、重载记忆和 C 键不改变操作方案。

- 2026-12-23 发布 0.10.0。默认 WASD，另支持右键点地，两套都由玩家瞄准。新增大剑士带练及受击前重练，保留 0.9.1 固定入口。

- 2026-12-22 发布 0.9.1。单人默认自动瞄准，键鼠自由瞄准可选。保留 0.9.0 的固定地址。

- 2026-12-22 新增独立的锋境静态入口，保留现有展示页。
- 在 Arena 根目录执行 `npm run build:static --workspace @ega/arena-spell-duel`。发布新版本时从 `apps/arena-spell-duel/dist/game/showcase/` 仅同步对应版本目录和当前入口。检查主站构建产物与分发包一致，并用浏览器验证无后端的人机、同屏、触屏练习和固定种子复盘。
