# 大肥鱼 · DSH 侧边栏宠物

DeepSeek Harness 的本地插件项目：把左侧边栏收拾成角色优先的菜单，并在顶部放一只会呼吸、眨眼、轻微摆动的「大肥鱼」半身像。插件本体在 [`fatfish-sidebar-pet/`](fatfish-sidebar-pet/README.md)，功能、状态机、调参位置和限制都写在那里。

## 来源与使用声明

角色形象、参考图和帧素材来自社区，由 **鲸鱼娘开源资产库** 整理，维护者 **TreapGoGo**：[网站](https://treapgogo.github.io/deepseek-whale-girl/) · [GitHub](https://github.com/TreapGoGo/deepseek-whale-girl)。

角色本身另有原作者：基础鲸鱼娘形象为 **上善无形**，DeepSeek 女仆二次设计为 **ZipZipPipe**，`refs/dafeiyu-240/` 与 `assets/frames/` 的表情 GIF 为 **ming** 改绘整理；三者公开声明均为 CC BY-NC-SA 4.0（署名、非商业、相同方式共享）。插件里的头像是在此之上重绘的二次创作。

资产库是社区自发的非官方项目，不代表深度求索公司或 DeepSeek 官方立场；它的 MIT 与 CC BY-SA 4.0 许可只覆盖站点代码和自己的文字、提示词，角色设定图与社区投稿另行授权。本仓库不主张角色形象版权，不授予商业使用权，角色素材按 CC BY-NC-SA 4.0 使用。完整许可链与侵权处理方式见 [`NOTICE.md`](NOTICE.md)。

思考状态瞳孔里轮换的 26 个外星文字另有出处：取自 Transformers Wiki 的 Autobot 字母表（[Autobot Translations.jpg](https://tfwiki.net/wiki/File:Autobot_Translations.jpg)，设计者 Jim Sorenson），该图在 TFWiki 按合理使用收录，版权归 _Transformers_ 品牌方。范围与处理方式同样写在 `NOTICE.md`。

## 目录

| 路径 | 内容 |
| --- | --- |
| `fatfish-sidebar-pet/` | 插件本体：`index.js`、`client.js`、`locale/`、`assets/`、README |
| `refs/` | 设定图与参考图（`dafeiyu-sheet.png`、清理后的帧、240 帧归档） |
| `assets/` | 帧序列与 `frames.json`，供切图脚本使用 |
| `pet/` | 早期版本的成品贴图 |
| `scripts/` | `split_frames.py`，把整张帧表切成单帧 |
| `work/` | 中间渲染与试验脚本，不纳入版本控制 |

## 开发

插件按 DSH 插件结构组织，`package.json` 声明 bundle patch 与 web client 入口，客户端逻辑构建进 `fatfish-sidebar-pet/client.js`。改动 `client.js` 后需要重新加载插件并刷新页面查看效果。
