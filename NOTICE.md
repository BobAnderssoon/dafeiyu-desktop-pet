# 来源与使用声明 / Credit and usage notice

本仓库的「大肥鱼 / 鲸鱼娘」角色形象、参考图和帧素材全部来自社区创作，源头是社区项目 **鲸鱼娘开源资产库**。本文件记下出处、原作者、许可边界，以及如何把删除请求送到这里。

This file records where the Whale Girl (大肥鱼) material in this repository came from, who made it, what it is licensed under, and how takedown requests reach this project.

## 资产库 / The asset library

| 项目 | 内容 |
| --- | --- |
| 网站 | [鲸鱼娘开源资产库](https://treapgogo.github.io/deepseek-whale-girl/) |
| 仓库 | [TreapGoGo/deepseek-whale-girl](https://github.com/TreapGoGo/deepseek-whale-girl) |
| 维护者与作者 | **TreapGoGo**（社区自发维护） |
| 本仓库取用的部分 | 首页「成熟比例鲸鱼娘」设定图与角色参考，以及它整理的表情包与社区资源 |

鲸鱼娘是社区围绕 DeepSeek 官方标志里的鲸鱼自发创作、不断变化的去中心化形象，没有官方标准人设。资产库由社区自行维护，不代表深度求索公司或 DeepSeek 官方立场；本插件同样是非官方、非商业的社区作品，与深度求索公司没有关联。

## 上游作者与许可链 / Upstream credits

资产库本身是整理者，角色形象另有一串原作者。按目前可核实的公开声明：

| 贡献 | 作者 | 公开声明 |
| --- | --- | --- |
| 鲸鱼娘基础角色 | **上善无形** · [B 站声明](https://www.bilibili.com/opus/1231977657712771073) | CC BY-NC-SA 4.0；非商业、署名、衍生同协议 |
| DeepSeek 女仆二次设计 | **ZipZipPipe** · [B 站声明](https://t.bilibili.com/1231980045693616162) | CC BY-NC-SA 4.0 |
| `refs/dafeiyu-240/` 与 `assets/frames/` 的 100 个表情 GIF | **ming**（AI 辅助改绘、动作帧整理、配字与合成） | 新增贡献部分按 CC BY-NC-SA 4.0 提供，不覆盖第三方权利；原始说明见 [`refs/dafeiyu-240/来源与许可说明.txt`](refs/dafeiyu-240/来源与许可说明.txt) |
| `refs/dafeiyu-sheet.png` 设定图 | 逐图作者**未核实** | 资产库中同类「大肥鱼三视图 · 女仆版」署名为世界猫，上游为 ZipZipPipe / 上善无形；以同一条授权链理解，但未取得逐图确认 |

`NOTICE` 中的 CC BY-NC-SA 4.0 指 [Creative Commons 署名—非商业性使用—相同方式共享 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)。

## 瞳孔里的外星文字 / The glyph alphabet in the pupils

思考状态下，双眼瞳孔会在 26 个「外星文字」之间轮换。这套字形另有出处，与上面的鲸鱼娘素材无关：

- 来源：Transformers Wiki 的文件页 [Autobot Translations.jpg](https://tfwiki.net/wiki/File:Autobot_Translations.jpg)
- 文字设计：**Jim Sorenson** 设计的 Autobot 字母表，大致参照《Cosmic Rust》一集中出现的书写
- 文件页的标注：图片属于 _Transformers_ 品牌，版权最可能归其出品公司（Hasbro / Takara Tomy）。TFWiki 以「少量低分辨率图片用于说明」的合理使用方式收录该图；站点正文按 CC BY-SA 3.0 授权，但**图片本身不在该授权内**
- 本插件的用法：从这张表里裁出 26 个字形，缩放后作为瞳孔贴图，仅作装饰，不参与任何文字编码或解码

因此本插件不对这套字形主张任何权利，也不表示 Hasbro、Takara Tomy、TFWiki 或 Jim Sorenson 认可本项目。权利的归属以权利方与 TFWiki 的说明为准；收到权利方或 TFWiki 的移除要求，我们会替换或去掉这些瞳孔贴图。

English: the 26 glyphs in the working-pose pupils are cropped from the Autobot alphabet sheet [Autobot Translations.jpg](https://tfwiki.net/wiki/File:Autobot_Translations.jpg) on Transformers Wiki, designed by Jim Sorenson. That file is hosted there under fair use; the Transformers brand and its copyrights belong to their owners, most likely Hasbro / Takara Tomy. TFWiki's text is CC BY-SA 3.0, which does not extend to the image. This project uses the glyphs only as decorative pupils, claims no rights in them, implies no endorsement, and will remove them on request.

## 本仓库的二次创作 / What this repository adds

插件里的头像不是上面任何一张原图。`refs/dafeiyu-sheet.png` 是重绘的输入，Qwen Image Edit（Replicate）与 Seedream 4.0 把它改成配对的开眼 / 闭眼半身像和思考姿态，再做色键抠图与底部淡出，最后缩到 640 × 640。构图、神态、光照和背景都与原图不同。流程见 [`fatfish-sidebar-pet/README.md`](fatfish-sidebar-pet/README.md) 的 "How the art was made"。

## 许可边界 / License boundaries

资产库 README 写明：

- 网站源代码：MIT。
- 站点原创说明文字与生成提示词：CC BY-SA 4.0。
- **角色设定图、社区投稿和外部项目素材不在上述许可内**，各自遵循作者或来源的授权；收录不代表资产库拥有那些作品的版权。

因此，本仓库：

- 对角色形象不主张版权，也不把设定图、表情包或任何社区素材再授权给第三方。
- 插件中的角色素材按上游声明的 CC BY-NC-SA 4.0 理解与使用：署名、非商业、衍生作品同协议共享。本仓库的代码（`client.js`、`index.js` 等）不因这条许可而受限，但代码许可不包含任何角色形象权利。
- 商用、印刷、收费分发或任何以角色形象为基础的营利行为，都需要另行取得原作者许可；本仓库不提供这种许可。
- 逐图作者或授权无法核实时，按「未获授权」处理，不推定许可。
- 收录、引用或致谢都不表示原作者、资产库或深度求索对本插件背书。

## 侵权处理 / Takedown

如果某张参考图或二创作品的作者、投稿者不希望被本插件使用，请通过以下任一渠道说明作品与诉求：

- 资产库反馈入口：<https://github.com/TreapGoGo/deepseek-whale-girl/issues/new?template=feedback.yml>
- 本仓库的 issue

确认后我们会移除相关素材，并重新生成或替换受影响的部分。

## English summary

The Fatfish / Whale Girl material in this repository is community art, aggregated by the community project *鲸鱼娘开源资产库* (Whale Girl Open Asset Library), <https://treapgogo.github.io/deepseek-whale-girl/>, maintained by **TreapGoGo**. The base character was created by **上善无形** and the DeepSeek maid redesign by **ZipZipPipe**, both publicly released under CC BY-NC-SA 4.0 (attribution, non-commercial, share-alike); the 100 sticker GIFs under `refs/dafeiyu-240/` and `assets/frames/` were adapted and assembled by **ming** under the same terms. The character sheet's per-image author is unverified. The library's own MIT and CC BY-SA 4.0 licenses cover only its site code and its prose and prompts, not the character sheets, community submissions or third-party assets. The busts in this plugin are derivative redraws of that art, not originals. This repository claims no copyright in the character design, grants no commercial rights to it, and follows CC BY-NC-SA 4.0 for the character art. Takedown requests: open an issue at the library's feedback form or in this repository.
