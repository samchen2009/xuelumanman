# 学鹿漫漫官网

基于 `studytrail-ai-companion` 的页面组件，使用 React、Tailwind CSS 和 Vite。图片来自桌面项目的品牌素材和示例数据设计稿。

## 本地开发

```sh
npm ci
npm run dev
npm run build
```

生产文件生成到 `dist/`，由 ECS 上的 Caddy 静态托管。站点配置见 [deploy/Caddyfile](deploy/Caddyfile)。将构建产物发布到 `/srv/xuelumanman/releases/` 下的独立目录，再把 `/srv/xuelumanman/current` 指向待发布目录。Caddy 主配置导入此站点配置，配置变更后先校验再重载。

## 桌面安装包

线上官网从同源 `/desktop-downloads.json` 读取最新公开测试版。ECS 从桌面验收目录选取最新完整版本，校验三个安装包后更新下载清单。网站按清单显示版本和链接，日常发版无需重新构建网站。 [桌面发布与部署说明](https://github.com/samchen2009/studyroad/blob/master/docs/desktop-release-ci.md)

`.env.production` 提供下载清单首次部署前的公开下载链接，也可通过 `.env.production.local` 在本地覆盖。下面的值会进入公开构建产物。设置 `VITE_DOWNLOAD_PREVIEW=true` 会显示公开测试版说明。

| 平台 | 安装包地址 | 版本（可选） |
| --- | --- | --- |
| macOS Apple 芯片 | `VITE_DOWNLOAD_MACOS_ARM64_URL` | `VITE_DOWNLOAD_MACOS_ARM64_VERSION` |
| macOS Intel 芯片 | `VITE_DOWNLOAD_MACOS_X64_URL` | `VITE_DOWNLOAD_MACOS_X64_VERSION` |
| Windows x64 | `VITE_DOWNLOAD_WINDOWS_X64_URL` | `VITE_DOWNLOAD_WINDOWS_X64_VERSION` |

macOS 使用 `.dmg`，Windows 使用 `.msi` 或 `.exe`。构建配置会公开在网页中，安装包地址应为可直接访问的公开 URL。
