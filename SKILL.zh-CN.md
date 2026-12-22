# 从一句游戏想法到第一关

[English](SKILL.md)

拿到新游戏开发任务后，自己完成建目录、安装、编码、运行、排错和验证。若用户只要求方案或文档，交付对应材料即可。接手已有仓库先读其中的 AGENTS.md、DESIGN.md、docs/README.md 和 docs/roadmap/CURRENT.md，检查工作树、锁文件与正在占用的端口，沿用已有结构、引擎和存档契约。

可直接给 Agent 的任务示例

> 使用 $game-starter 在 games/ 下创建 Moon-Post。做一款竖屏送信解谜游戏，玩家把三封信送到图案相同的邮箱，路线不能交叉。先做 H5 和首关，装依赖和解谜技能，支持撤销、重试和通关。用占位图验证操作，正式美术只准备 gen-assets 任务并预览。运行测试与生产构建，给出试玩地址和验收记录。

## 1. 确定交付目标

先写一句可验证的玩法描述，包含玩家操作、状态变化、胜负与重试。把首关的最短操作序列及预期结果写入 docs/design/gameplay.md。信息不足时优先采用可逆的默认值，在交接中列明。新作默认竖屏手机优先，支持触摸、鼠标、键盘。第一轮做完整的一局，再扩展关卡和内容。

| 目标 | 技术选择 | 何时调整 |
| --- | --- | --- |
| 可分享网页、itch 试玩、轻量 2D 原型 | 严格模式 TypeScript ESM + Vite，Canvas 负责场景，DOM/CSS 负责控件。纯格子也可只用 DOM | 先测首屏、触控、资源路径和帧耗 |
| 同一玩法要跑 iOS 或 Android | 保留 Web 规则和渲染，在 mobile/ 单独接 Capacitor，只装目标平台 | WebView 中用最忙关卡测冷启动、15 分钟持续性能、音频中断、离线与内存 |
| 重 3D、依赖引擎物理，或实测 WebView 优化后仍达不到目标 | 评估 Godot 等引擎，用同一小场景比较性能、包体和维护成本 | 已有 Godot 主工程继续走原生导出 |

## 2. 从空目录启动

**完整技能包**解压后保留 game-starter/ 整个目录。Codex 可放在 `$CODEX_HOME/skills/`（默认 `~/.codex/skills/`），项目级放在 `.agents/skills/`。其他 Agent 直接读取该目录的 SKILL.md 即可。在 games/ 工作区根目录执行以下命令。

```sh
S="${CODEX_HOME:-$HOME/.codex}/skills/game-starter"
# 也可设为解压后的绝对路径
node -v
pnpm -v
bun "$S/scripts/create.ts" ./Moon-Post
cd Moon-Post
pnpm dev
```

- 示例名换成新项目名，目录以英文字母开头，可含数字和连字符。脚本要求父目录已存在，目标目录尚不存在。脚手架使用 Bun 1.5.0+。游戏模板基线为 Node 24、pnpm 11、Vite 8.4.2、Capacitor 9.2.0。缺 pnpm 时可用 `npm exec --yes --package=pnpm@11.5.1 -- bun "$S/scripts/create.ts" ./Moon-Post` 临时提供命令。已有版本管理器优先沿用。
- 默认只建 H5。需要原生调试时首次调用加 `--ios`、`--android` 或两者。默认安装全部十项配套技能，加上 game-starter 共 11 项。使用可信自定义来源可加 `--skills /绝对路径/.agents`，同名技能会优先从该目录复制，发布前核对其内容与许可。脚本会安装、生成锁文件、执行 verify，并按选择添加和同步原生平台。用终端实际输出的本地地址试玩。
- 已有目录不要重跑创建器。安装失败时保留现场，在相应目录修复后续跑中断步骤。已提交锁文件的项目先用 `pnpm install --frozen-lockfile`，mobile/ 有独立锁时在其中再执行一次。新增包写明用途，运行时库与开发工具分开，避免混用包管理器。
- 创建结果含输入自检页、规则示例及测试、AGENTS.md、DESIGN.md、技能副本与素材台账。自检页只能验证点亮与重置。用户要求游戏时，继续替换 lights 示例及其测试，做出目标玩法、首关、结算和再次游玩。

若只有 Markdown，可运行 `git clone https://github.com/oddknack/game-starter.git`，将 S 设为克隆目录，再运行上面的命令。

## 3. 配套技能装在哪里

在已有项目根目录执行 `bun "$S/scripts/install-skills.ts" .` 可离线补齐缺失技能。脚本只写入 .agents/，已有技能保留原样，异常目录会报错。按任务阅读 `.agents/skills/<名称>/SKILL.md`。

| 工作 | 读取的技能 |
| --- | --- |
| 类型建模、状态约束和边界校验，优先阅读 | principle-type-system-discipline |
| 编写、审查 TypeScript 前接着阅读 | typescript-best-practices |
| 核心循环、规则、教学、反馈 | game-design |
| 路线、关卡节奏、难度递进 | level-design |
| 格子求解、撤销、可解性与难度曲线 | puzzle |
| HUD、按钮状态、弹窗与安全区 | game-ui-and-hud |
| 美术方向、资产家族与透明度检查 | create-game-assets |
| 动作节奏、命中和胜负反馈 | game-feel |
| SFX、BGM、音量与中断 | audio-design |
| 浏览器实玩与截图 | ego-browser |

八份双语游戏技能为本项目编写的独立指南，另外两份 TypeScript 技能保留上游 MIT 许可和参考资料。浏览器、原生工具链与 gen-assets CLI 需单独提供。使用 ego-browser 时先运行 `ego-browser skill`，缺失时按实际环境选择其他可用的浏览器并记录。

## 4. TypeScript 文件落位和依赖方向

新项目默认启用 strict，运行时、测试、工具和 Vite 配置都使用 TypeScript。按职责、状态所有权与依赖方向分层。每个功能独立演进时再拆子目录，文件行数只用于提示审查。禁止压行、编号切片和大杂烩入口。用可辨识联合描述动作与事件，穷尽分支，存档及外部数据从 unknown 开始校验。执行 pnpm check 检查类型、纯规则层和模块依赖。补装技能时保留旧项目原有技术栈。

```text
index.html                 文档、视口、挂载点和模块入口
src/main.ts                仅启动和引入样式
src/app/                   场景切换、输入调度、生命周期与销毁
src/game/                  纯规则、关卡、状态、胜负、种子随机、回放
src/render/                Canvas 绘制、镜头、坐标换算、贴图缓存
src/ui/                    HUD、按钮、菜单、弹窗和焦点管理
src/audio/                 音频解锁、混音、音乐和音效
src/services/              存档、语言、分享、原生桥、埋点等外部能力
src/styles/                tokens.css、公共控件、按场景拆分的样式
assets/  public/  i18n/    参与打包的资源、原样发布文件、语言表
scripts/  tests/           构建与校验工具、独立 *.test.ts
docs/                      玩法、素材作业、迭代证据
mobile/                    可选，原生依赖、配置与平台工程
```

- 应用入口把输入映射为 action。规则层用 `step(state, action) → {state, events}` 表达结果。渲染读取状态，音频与提示消费一次性事件。禁止业务模块反向导入 src/main.ts 或 src/app/，规则层不读 DOM、Canvas、时间、存储或原生 SDK。相同初始状态和输入序列应可重放。
- 回合制只在行动时推进。实时游戏固定逻辑步长，用 requestAnimationFrame 绘制，限制补帧次数。切后台暂停并清理按键状态，回来重置时钟。触控和鼠标统一 Pointer Events，处理 pointercancel。按实际画布矩形把屏幕坐标映射到逻辑坐标，绘图倍率与命中计算分离。
- 用 ES 模块和具名导出，文件按职责拆分，业务文件用 kebab-case，函数用动词。根目录只留入口、配置和顶层文档。文本用 textContent，本地化集中管理。存档按游戏隔离 key，带版本和迁移测试，损坏时保留原数据。重试、连点、恢复前台不得重复结算。
- 用静态 import 或 `new URL('../../assets/hero.webp', import.meta.url)` 从 src/render/ 引用素材。嵌套部署和原生包使用 [Vite 相对路径](https://vite.dev/guide/build.html#relative-base)。检查生产构建无丢图。public/ 不放原画、密钥、任务回执或未发布内容。dist/ 与 mobile/www/ 由构建生成。

## 5. 让多位 Agent 画出同一款游戏

**每个项目只维护一份 DESIGN.md**。先读已有规范、参考图和真实截图。新作先定一张可玩的基准画面，含主角、背景、关键道具、HUD 和主按钮，再做第二屏。例如，玩具风游戏可采用高饱和色、圆润的微缩 3D 造型、左上柔光与独立排字。具体游戏遵循自己的美术契约，保留项目独有的镜头、材质和造型。

| 需要锁定的内容 | 落地与复查方式 |
| --- | --- |
| 主体识别 | 记录轮廓、头身比、朝向、镜头、光向、描边、留白、锚点、禁用项和参考图路径。用同一基准图生成变体 |
| 颜色与尺寸 | 语义色、字号、间距、圆角、阴影、动效时长写入 tokens.css。Canvas 初始化或主题切换时读取同一组变量。示例 `--paper`、`--ink`、`--accent`、`--danger` |
| 组件 | 共用按钮、面板和图标，覆盖默认、悬停、按下、焦点、禁用、选中和加载中。文案、数字、价格由代码排版，图标配可访问名称 |
| 信息密度 | HUD 只常驻局内必读项。背景铺满，操作区避开安全区。触控热区以 48 CSS px 起测，正文对比度目标 4.5∶1，重要图形 3∶1。颜色配合形状、图案或数字 |
| 回归 | 同一关卡、同一状态、同一尺寸并排比对首页、局内、结算。看灰阶、最繁忙背景、最长译文、按下态和键盘焦点。记录截图路径和允许差异 |

## 按需求选用工具

在新项目中先读 AGENTS.md，开始开发或验收时从游戏根目录运行 `pnpm --silent run kit`。根据用户要达成的效果选择并执行任务所需的步骤，无需用户点名工具。可组合界面、美术、声音、手感、玩法和验收流程。读取对应技能和工具指引，优先使用探测到的路径。旧项目没有该脚本时，在游戏根目录运行 `node <脚手架目录>/assets/template/scripts/game-kit.ts`。缺工具时继续独立工作，说明未验证的部分。遵守已有付费、试听确认与发布授权范围。

## 6. gen-assets 图片和音效

生成 UI 图片、音效或背景音乐前，先用 `gen-assets --catalog DIR --search TERMS` 检索项目允许复用的素材目录。核对用途和授权后直接复用已有文件。每个素材保留同名 `.asset.json`，任务填写描述、用途和标签，分别注明页面与元素、游戏事件或音乐场景。需要变体时先用 `--reuse FILE.asset.json --folder NEW_DIR --dry-run` 预演。不要复制供应商私有回执。UI 页面仍需配套布局。

每张 UI 设计稿必须附同一页面、状态和版本的布局 JSON。生图前在 `screen.json` 定义设计尺寸、元素 ID、父子坐标、图层、素材引用、文字样式、按钮动作与热区。使用 Game UI Compiler 输出 `layout.json` 与 `agent.json`，或沿用项目等价格式。和对应预览图、独立素材一起交付。生图任务和回执不能充当布局。对照同尺寸、同状态的批准稿验收，反推坐标在核对前标为估算。

游戏音效可用 `gen-assets --sfx --prompt "One dry crystal tap" --duration 0.5 --folder ./local-audio --filename tap.mp3 --dry-run` 预演。获准付费生成时才加载工具的私有环境文件。每个候选单独请求 ElevenLabs，结果不明确时保留回执，先核对计费。

在游戏根目录使用独立的 Bun 工具 `../game-kit/gen-assets/generate.ts`。先看工具 README 和 `bun --no-env-file ../game-kit/gen-assets/generate.ts --help`。若只有工具压缩包，检查目录后解压到独立位置。密钥只留在工具私有配置中，勿输出、复制进项目或写入 VITE_ 变量。缺工具或凭据时继续做占位、交互、台账和可执行的预览准备。

1. 提交前把共享约束与单张差异写入 docs/design/art-prompts.md，把任务写入 docs/assets/images/jobs/seed.json，在 assets/asset-manifest.json 登记相同 ID、来源、模型、用途、目标显示尺寸、参考图、提示词路径、状态和权利信息。沿用已有清单结构。
2. 下面仅示范一张基准道具。替换为本作描述。后续变体用 `"refs":["references/seed.png"]`，对应 docs/assets/images/references/seed.png。工具以 jobs 文件夹的上一级解析 refs。批量调用带 --use-refs，显式 --ids 会选中指定 ID，即使状态不为 todo。

```json
{
  "jobs": [{
    "kind": "image", "id": "seed_token_v1", "status": "todo",
    "size": "1024x1024", "transparent": true, "refs": [],
    "prompt": "One original chunky golden sun token, orthographic front view, eight rounded rays, smooth painted wood, upper-left soft light, strong silhouette at 48px, centered with 12% margin, transparent background, no lettering, no UI, no watermark."
  }]
}
```

3. 在游戏根目录预览。示例模型需按服务商支持情况核对，通过 --model 显式传入。核对任务数、输出路径、尺寸、参考图、提示词和状态，应看到 would-submit 或已有任务状态。无输出或缺图跳过不能算通过。

```sh
bun --no-env-file ../game-kit/gen-assets/generate.ts --model gpt-image-2.6-sunburst \
  --jobs docs/assets/images/jobs/seed.json --ids seed_token_v1 --use-refs \
  --folder docs/assets/images/inbox --count 1 --max-images 1 --dry-run
```

4. 用户任务包含实际生图且在授权数量内时，把 --dry-run 换成 `--env-file ../game-kit/gen-assets/.env`。先做一张基准图。网络中断保留原文件、路径和 .task.json，按工具说明续查同一次任务。受理情况不明时先核对回执，避免换名重复计费。
5. 用可用的图像检查工具验证尺寸与真实 alpha，制作整组预览。检查浅深底毛边、锚点、留白和实际游戏尺寸，地砖做 3×3 拼接。合格后将成品放入 assets/，写回采用路径、处理记录、状态与检查结果。候选、原图与回执留在发布目录外。

## 7. 给已有 H5 增加 Capacitor

先检查 [开发环境](https://capacitorjs.com/docs/getting-started/environment-setup) 与现有配置。iOS 需 macOS 和 Xcode 进行原生构建，Android 检查 Android Studio、JDK 与 SDK。已经有原生工程时复用其版本与 webDir。以下仅供**首次添加**独立 mobile/ 的 iOS 示例。平台、core、cli 使用同一兼容版本。将示例显示名与调试 ID 换成本作唯一值。

```sh
(
  set -e
  mkdir mobile
  cd mobile
  printf '%s\n' '{"name":"moon-post-mobile","private":true,"version":"0.1.0"}' > package.json
  pnpm add -E @capacitor/core@9.2.0 @capacitor/ios@9.2.0
  pnpm add -DE @capacitor/cli@9.2.0
  pnpm exec cap init "Moon Post" com.example.moonpost.debug --web-dir www
  cd ..
  pnpm exec vite build --outDir mobile/www
  cd mobile
  pnpm exec cap add ios
  pnpm exec cap sync ios
)
```

- Android 单平台替换包名和命令中的 ios 为 android。追加第二平台时在 mobile/ 添加对应依赖，只对新平台执行一次 cap add。日常按 [Capacitor 开发流程](https://capacitorjs.com/docs/basics/workflow) 先更新 mobile/www，再在 mobile/ 执行 `pnpm exec cap sync ios` 和按需 `pnpm exec cap open ios`。脚本创建的项目可从根目录运行 `pnpm build:mobile`。
- Web 入口要 import 原生插件时，保证 Vite 所在包能解析 JS 依赖，mobile/ 也声明匹配的原生插件。桥接逻辑集中到 services/，Web 提供可用的降级行为。检测前后台、返回键、音频解锁、断网、存档覆盖升级。原生包加载本地资源，避免旧 Service Worker 缓存和开发服务器地址进入产物。
- 调试 ID 只供本地使用。正式发行单独核对应用 ID、签名、权限、隐私、支付商品、广告位和测试开关。避免继承其他游戏的标识或凭据。生成平台、同步、编译、签名、装机和上架分别记录。

## 8. 验收与交接

1. 从干净安装运行 `pnpm verify`。模板检查语法与部分跨层引用，另检查循环依赖、资源引用与文档链接。为真实玩法覆盖合法和非法输入、胜负、重试、存档迁移，按需测试撤销、求解和回放。
2. 用 `pnpm preview` 试玩构建产物。375×667、390×844 模拟触摸，1280×900 检查鼠标与键盘。走完启动、首关、暂停恢复、失败重试、通关、再次进入。按项目语言表检查长文本。区分桌面模拟、系统模拟器和真机。
3. 在 docs/roadmap/CURRENT.md 留下日期、执行者、写入范围、操作路径、实际命令和结果、截图或日志、尚未验证项及下一步。交付给用户时提供项目绝对路径、启动命令、可玩内容和剩余限制。仅处理本次授权范围内的提交、外发或发布。
