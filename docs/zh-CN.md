# Humanoit 简体中文界面

中文版默认使用简体中文，并沿用之前保存的语言选择。点击启动页、编辑器顶栏或本地助手连接窗口的 **EN** 切换到英文，点击 **中文** 切回。也可在**设置 → 常规 → 编辑器 → 语言**中选择语言并保存。切换时无需重新载入项目。

## 本地运行

安装 Node.js 22.12 或更高版本。在含有 `package.json` 的源码目录运行以下命令。

```sh
npm ci
npm start
```

用桌面版 Chrome 或 Edge 打开[本地启动页](http://localhost:5848/)。未配置角色资源时，可以查看启动页和模板、切换语言，无法新建或编辑角色。按 **Ctrl+C** 停止服务。

## 配置 1.2 版角色资源

1. 先阅读[资源条款](../LICENSES.md)和[浏览器预览说明](packages.md#browser-preview)。私有资源须由你另行取得并获准使用。源码包不含这些文件。
2. 在仓库外准备预览目录，确认其中有 `PrivateAssets/CharacterRuntime`、`PrivateAssets/Materials` 和 `PrivateAssets/Library`。在仓库根目录的 `.env.local` 中填写 `HUMANOIT_PREVIEW_HOME=/absolute/path/to/preview`，将等号后的内容换成你的预览目录绝对路径。已设置的系统环境变量 `HUMANOIT_HOME` 优先。
3. 重启 `npm start`，此时会同时启动编辑器和本地助手。若已有助手运行，改用 `npm run dev` 单独启动编辑器。打开启动页，点击**新建项目**。浏览器首次从本机预览服务载入约 83 MB 的角色数据。请勿将私有目录、项目或密钥提交到仓库。

### 从 1.1 升级

先保留原项目和旧版安装。转换完成后用**另存为**保存副本。旧项目可能需要本地助手和匹配的 DNA 资源包。缺少内嵌骨骼时，请按提示选择形体设置相同、已绑定骨骼的角色副本。

`npm run projects:migrate` 只能转换已有文件，无法用 1.1 的安装生成 1.2 私有预览目录。如果你只有旧版资源，可以继续使用 [v1.1.0-zh.1](https://github.com/trsoliu/humanoit/releases/tag/v1.1.0-zh.1)。

## 快速试用

1. 在**身体 → 参数**里搜索“身高”或“Height”，点击数值输入目标。固定身高后可继续调整其他尺寸。
2. 在**面部 → 表情**里尝试微笑。按 **F** 让全身适应视口。
3. 在**设置 → 常规 → 编辑器**中选择测量单位。导出前先保存可编辑项目。

当前翻译覆盖常用面板、操作提示、设置与导出选项。独立的 Companion 授权页、部分专业工具、第三方说明和错误消息仍会显示英文。请以原始许可文本为准。

## 贡献翻译

界面词条位于 [zh-CN.json](../src/app/i18n/zh-CN.json)，含数值的动态文案由 [zh-CN.js](../src/app/i18n/zh-CN.js) 里的规则合成，[engine.js](../src/app/i18n/engine.js) 只负责按当前语言合成。新增一种语言：复制 `zh-CN.js` 改译，再在 [locales.js](../src/app/i18n/locales.js) 登记一行，设置里的语言列表会自动多出这一项。新增面向用户的文本时，保留程序标识、快捷键、单位和文件扩展名。可在显示项目名等原始内容的元素上设置 `translate="no"`。

运行 `npm run test:public` 检查词条。安装桌面版 Chrome 后，可运行 `npm run build:web` 和 `node scripts/qa/editor-locale.mjs` 检查语言切换、偏好保存和动态控件。
