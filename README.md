# 我的小宇宙

“我的小宇宙”是一个纯前端个人生活仪表盘。它可以直接打开使用，也可以通过本地服务器或静态网站作为 PWA 安装到桌面，并支持离线打开。

## 主要功能

- 今日待办：添加、完成、取消完成和删除待办。
- 番茄钟：25 分钟专注和 5 分钟休息。
- 快速便签：自动保存随手记录。
- 日期倒计时：记录一个目标日期。
- 习惯打卡：添加习惯、每日打卡、取消打卡、查看连续和累计次数。
- 本周概览：从历史记录汇总最近 7 天数据。
- 日历与历史记录：查看每天完成的待办、番茄钟、习惯和复盘。
- 今日复盘：记录心情、问题、总结和明天重点。
- 月度总结：从 `dailyHistory` 动态生成月度统计和文字总结。
- 工作台设置：调整模块显示、折叠和顺序。
- 数据管理：导出、导入和清空本地数据。
- PWA：支持安装、离线缓存和更新提示。

## 文件结构

```text
小宇宙/
  index.html
  style.css
  script.js
  manifest.webmanifest
  sw.js
  README.md
  CHANGELOG.md
  icons/
    icon-192.png
    icon-512.png
```

## 每个文件的作用

- `index.html`：页面结构，包含所有模块的 HTML。
- `style.css`：页面样式，包含深色/浅色主题、手机适配和 PWA 提示样式。
- `script.js`：所有交互逻辑、localStorage 数据读写、导入导出、PWA 注册。
- `manifest.webmanifest`：PWA 应用名称、图标、启动方式等配置。
- `sw.js`：Service Worker，用于缓存核心文件并支持离线访问。
- `icons/`：PWA 安装图标。
- `README.md`：项目说明。
- `CHANGELOG.md`：版本更新记录。

## 如何直接打开网页

在文件夹中双击 `index.html` 即可使用基础功能。  
注意：双击打开时地址是 `file://`，浏览器不允许注册 Service Worker，因此不能测试 PWA 安装和离线缓存。

## 如何使用 VS Code Live Server

1. 用 VS Code 打开本项目文件夹。
2. 安装 Live Server 扩展。
3. 右键 `index.html`，选择 `Open with Live Server`。
4. 浏览器会打开类似 `http://127.0.0.1:5500/index.html` 的地址。

通过 `localhost` 或 `127.0.0.1` 打开时，可以测试 PWA、安装和离线缓存。

## 如何安装 PWA

1. 使用 Live Server 或正式网站地址打开页面。
2. 等浏览器允许安装后，页面顶部会显示“安装应用”按钮。
3. 点击按钮，根据浏览器提示安装。
4. Chrome/Edge 地址栏右侧也可能出现安装图标。
5. iPhone/iPad 可点击浏览器分享按钮，再选择“添加到主屏幕”。

## 如何测试离线功能

1. 先在线打开页面一次，让 Service Worker 缓存核心文件。
2. 打开浏览器开发者工具。
3. 进入 Application/应用程序，确认 Service Worker 已注册。
4. 勾选 Offline，或断开网络。
5. 刷新页面，页面应仍可打开。

用户记录仍保存在 localStorage，Service Worker 只缓存应用文件。

## 如何导出和恢复数据

- 导出：在“数据管理”中点击“导出数据”，保存 JSON 文件。
- 恢复：点击“导入数据”，选择之前导出的 JSON 文件。
- 建议在更换浏览器、电脑、网站地址或清理浏览器数据前先导出备份。

## 如何更新 Service Worker 缓存版本

如果修改了核心文件并发布新版本，可以打开 `sw.js`，把：

```js
const CACHE_NAME = "my-universe-cache-v1";
```

改成新的版本名，例如：

```js
const CACHE_NAME = "my-universe-cache-v2";
```

用户再次访问时会检测到新 Service Worker，并显示“发现新版本”。

## localStorage 与访问地址绑定

浏览器会按“访问地址”隔离 localStorage。  
例如：

- `file:///.../index.html`
- `http://127.0.0.1:5500/`
- `https://example.com/my-universe/`

它们的数据互相独立。看起来像“数据不见了”时，通常是因为访问地址变了。

## 从 localhost 迁移到正式网站

1. 在 localhost 页面中点击“导出数据”。
2. 部署项目到正式网站。
3. 在正式网站打开页面。
4. 点击“导入数据”，选择刚才导出的 JSON。
5. 确认数据恢复后，再继续使用正式地址。

## 常见问题

### 双击打开时没有安装按钮

这是正常的。PWA 需要 `http://localhost`、`127.0.0.1` 或 HTTPS。

### 离线后页面打不开

先确认你在线打开过页面一次，并且 Service Worker 已注册。也可以在开发者工具中清理旧 Service Worker 后重新打开。

### 数据突然变少

检查是否换了浏览器、换了访问地址，或清除了浏览器数据。可以通过导入 JSON 备份恢复。

### 更新后页面还是旧样式

尝试刷新页面。如果仍旧不更新，修改 `sw.js` 的 `CACHE_NAME` 版本号并重新发布。

### 导入失败

请确认选择的是本应用导出的 JSON 文件，没有被手动破坏格式。

## 部署到 GitHub Pages

### 1. 创建 GitHub 仓库

1. 登录 GitHub。
2. 点击右上角 `+`，选择 `New repository`。
3. 填写仓库名称，例如 `my-universe`。
4. 仓库可以选择 Public 或 Private；如果使用免费 GitHub Pages，Public 仓库最省心。
5. 不需要勾选自动生成 README，因为本项目已经有 `README.md`。

### 2. 提交当前项目文件

在项目文件夹中打开终端后，按顺序执行：

```bash
git init
git add .
git status
git commit -m "Prepare my universe PWA for GitHub Pages"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

提交前建议先看一眼 `git status`。本项目已经提供 `.gitignore`，会忽略导出的 `*.json` 个人数据备份，但不会忽略 `manifest.webmanifest`。

### 3. 在 GitHub Pages 中发布

1. 打开 GitHub 仓库页面。
2. 进入 `Settings`。
3. 左侧选择 `Pages`。
4. 在 `Build and deployment` 中，`Source` 选择 `Deploy from a branch`。
5. `Branch` 选择 `main`，目录选择 `/ (root)`。
6. 点击 `Save`。

等待 GitHub 构建完成后，页面会显示正式网站地址，通常类似：

```text
https://你的用户名.github.io/你的仓库名/
```

### 4. 检查 PWA 和 Service Worker

1. 用 GitHub Pages 的 HTTPS 地址打开网页。
2. 打开浏览器开发者工具。
3. 进入 `Application` 面板。
4. 查看 `Manifest`，确认应用名称、图标和启动地址正常。
5. 查看 `Service Workers`，确认 `sw.js` 已注册。
6. 首次在线打开后，再切换到离线模式刷新页面，确认页面仍能打开。

### 5. 发布后续更新

修改 HTML、CSS、JavaScript、图标或 manifest 后：

1. 如果改动了会被离线缓存的核心文件，打开 `sw.js`。
2. 修改 `CACHE_NAME`，例如从 `my-universe-cache-v1-4-release` 改为新的版本名。
3. 提交并推送：

```bash
git add .
git commit -m "Update my universe"
git push
```

用户再次访问后，应用会检测到新的 Service Worker，并显示“发现新版本”提示。

### 6. 回退到旧版本

如果新版本有问题，可以在 GitHub 的提交记录中找到上一个稳定提交，然后：

```bash
git revert 有问题的提交ID
git push
```

也可以在本地切换到旧提交确认效果，再重新发布。回退代码不会主动清空浏览器中的 localStorage 数据。

### 7. 为什么不能上传个人 JSON 数据备份

导出的 JSON 可能包含待办、便签、习惯、复盘、历史记录等私人内容。即使仓库是 Private，也建议不要把这些备份提交到 Git。需要迁移数据时，请在网页内使用“导出数据”和“导入数据”功能。

### 8. 从本地地址迁移到正式网站

localStorage 会按访问地址隔离数据。`http://127.0.0.1:5500/`、`file:///.../index.html` 和 GitHub Pages 地址的数据互不相通。

迁移步骤：

1. 在旧地址打开网页。
2. 进入“数据管理”，点击“导出数据”。
3. 打开 GitHub Pages 正式地址。
4. 进入“数据管理”，点击“导入数据”。
5. 选择刚刚导出的 JSON 文件并确认导入。
