# 水色志 · SHUISE JOURNAL

一册可翻阅、可试色、可随四时流转的东方水色谱，也是可检索、可收藏的中国传统色彩档案馆。纯前端实现，无框架、无后端、无 API Key。

## 本地预览

零依赖本地服务器：

```bash
pnpm start
# 或
node server.mjs
```

打开 <http://127.0.0.1:4173>。也可以直接双击 `index.html`：档案馆在 `file://` 下会自动使用与 JSON 同步的静态镜像，HTTP/HTTPS 下读取规范 JSON 文件。

## 内容与功能

### 原有内容

- **卷首与十二色色带**：原六组海报、十二种色彩的 RGB / HEX 值全部保留，色带可打开对应配色。
- **色谱**：六帧水彩海报、「花信 / 晚照 / 夜话」筛选与配色故事；海报真实原色不改。
- **试色台**：任选原配色、拖动比例、实时预览，并复制配色变量。
- **入画**：去背后重绘的水墨宣纸人物别册。
- **水色手记**：配色理念与使用说明。

### 模块 01 · 四时流转

- `春 · 花信`、`夏 · 荷风`、`秋 · 桂序`、`冬 · 素雪` 四套完整主题。
- 不只是换底色：宣纸、墨色、强调色、玻璃、深浅展陈厅、按钮、弹窗和页脚都随主题变化；分别配有飘瓣、流萤、银杏叶、细雪动态背景。
- 右侧「四时流转」可手动切换；「随令」按当前月份自动推荐（春 3–5 月、夏 6–8 月、秋 9–11 月、冬 12–2 月）。
- 选择保存在 `localStorage["shuise-season-v1"]`，值为 `spring / summer / autumn / winter / auto`。
- 主题只改变周围界面。原十二色、海报、档案馆色块始终使用真实色值。

### 模块 02 · 中国传统色彩档案馆

- 55 种颜色、九大色系：红 7 种，橙、黄、绿、青、蓝、紫、白、灰黑各 6 种。
- 数据独立保存在 `data/traditional-colors.json`：名称、拼音、HEX、RGB、HSL、类别、介绍、文化背景、诗词或原创赏析、推荐搭配、标签、参考版本。
- 每张色笺展示真实色块、中文名、拼音、HEX、色系和收藏按钮；悬停、点击不改变色块本身。
- 分类、中文名、拼音（有/无空格）、HEX（带/不带 #）、标签搜索可以组合使用；「我的收藏」也参与组合筛选。
- 排序：默认、中文名称、色相、明度。
- 「随机探索」每次从全库抽取并打开详情，不修改数据、筛选或收藏。
- 详情含大色面、色值复制（HEX、RGB、HSL、CSS 变量）、文化来源、诗词/赏析与 3 个推荐搭配色。
- 收藏只在 `localStorage["shuise-archive-favorites-v1"]` 中以颜色 ID 数组保存，刷新后保留。

## 色彩数据说明

中国传统色没有唯一不变的屏幕色值；矿物、植物、工艺与不同整理版本之间都可能不同。本项目不把某个数字冒充唯一标准：

1. 每个色名记录 `source` 来源与版本，`meta.sources` 列出完整信息。
2. 主要参考：《中国传统颜色》开源整理版（`color-art 0.3.6` 所引数据）、《中国古代颜色表》（longtian，2016）、中国色 `zhongguose.com` 现代数字色库，以及《中国传统十二绘色谱》专题整理。
3. RGB、HSL 均由最终 HEX 计算并校验；半值按四舍五入取整。
4. 诗词有明确出处者标明作者篇名；无法确认与颜色有直接古诗关联时，使用明确标注的「原创赏析」。
5. 推荐搭配由色相、明度、冷暖规则生成，全部引用馆内真实 ID。

## 文件结构

```text
index.html                    主页面与语义结构
styles.css                    原有视觉系统与响应式布局
seasons.css                   模块 01：四季变量、动态背景、季节切换器
app.js                        原有画廊/弹窗/试色逻辑、四季主题、共享前端工具
color-archive.css             模块 02：档案馆、色笺、筛选器与详情样式
color-archive.js              模块 02：数据读取、检索、排序、收藏、复制、详情
data/
  traditional-colors.json     规范数据库（55 色）
  traditional-colors.js       file:// 预览用同步镜像
scripts/
  sync-archive-data.mjs       修改 JSON 后同步镜像
server.mjs                    零依赖本地静态服务器
assets/                       海报 WebP、字体、人物水墨、favicon
package.json                  启动与数据同步脚本
```

扩展颜色：编辑 `data/traditional-colors.json`，保持 ID 唯一并让推荐引用真实 ID，然后执行：

```bash
pnpm sync:colors
# 或 node scripts/sync-archive-data.mjs
```

## 兼容性与验证

- 已在 Edge Chromium 桌面 1440×1000 与移动仿真 390×844 下实际测试。
- 数据检查：55 条、ID 唯一、必填字段完整、HEX 合法、RGB 与 HSL 对应、九大色系齐全、推荐 ID 全部可解析。
- 功能实测：分类、中文/拼音/HEX/标签搜索、组合筛选、四种排序、随机探索、详情、四种复制、收藏/取消、刷新保留、空状态。
- 兼容实测：四季主题切换与季节记忆、主题变化后色块 RGB 不变、原十二色数据不变、六张海报与原有弹窗/试色功能正常、无控制台异常、无横向溢出。
- 所有资源均为相对路径；`fetch("data/traditional-colors.json")` 也相对当前页面，因此兼容 GitHub Pages 的项目子路径。

## 部署到 GitHub Pages

在项目目录打开 PowerShell：

```powershell
git init
git add .
git commit -m "feat: add four seasons themes and traditional colour archive"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后在 GitHub 仓库进入 `Settings → Pages → Build and deployment`：

- Source 选择 `Deploy from a branch`
- Branch 选择 `main`，目录选择 `/(root)`
- 保存并等待部署完成

访问 `https://<你的用户名>.github.io/<仓库名>/`。不需要构建命令、环境变量或服务端；若仓库未使用 Jekyll，可保留空的 `.nojekyll` 文件。

