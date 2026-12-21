# SiteInfo Viewer · 本地网站信息查看器

打开弹窗即可查看当前网站的 sessionid、Access Token、Refresh Token 与完整 Cookie。本地浏览器扩展，无需账号，不上传、不保存。

**[下载扩展压缩包](https://github.com/smdqymz123/local-site-info-viewer/releases/latest/download/local-site-info-viewer-v1.0.0.zip)** · [安装说明](#安装) · [发行记录](https://github.com/smdqymz123/local-site-info-viewer/releases) · [反馈问题](https://github.com/smdqymz123/local-site-info-viewer/issues)

## 安装

1. 从发行页下载 ZIP 并完整解压（也可直接克隆本仓库文件夹）。
2. Chrome / Edge 打开扩展管理页，开启「开发者模式」，点击「加载已解压的扩展程序」，选择本文件夹。
3. 打开目标网站并正常登录，点击扩展图标读取。浏览器首次安装或更新时可能要求确认网站访问权限，这是浏览器自身确认，不能跳过。

## 查看字段

| 字段 | 匹配的 Cookie 名称 | 说明 |
|---|---|---|
| sessionid | `sessionid` | 不把其他 token 伪装成 sessionid |
| Access Token | `access_token`、`access-token`、`accessToken` | 无匹配则留空提示 |
| Refresh Token | `refresh_token`、`refresh-token`、`refreshToken` | 无匹配则留空提示 |
| Cookie | 当前网址适用的全部非分区 Cookie | 按 `name=value` 用 `; ` 拼接 |

## 常见问题

**为什么没找到 Token？** 不同网站命名不同，部分站点把 token 存在 localStorage 或内存中。本扩展不读取 localStorage、不绕过登录。

**为什么只显示当前网站？** 权限范围仅为 activeTab 与当前网址适用的 Cookie，不后台采集其他站点。

**凭据安全吗？** 读取结果属于登录凭据，请勿分享；复制后注意系统剪贴板历史与同步。关闭弹窗即清除内存中的显示，不会退出网站登录。

**哪些页面不支持？** 浏览器设置页、扩展商店、本地文件等特殊页面无法读取 Cookie。

## 隐私与边界

只读取当前网址适用的非分区 Cookie；无后台脚本，不上传、不保存。读取到不代表会话仍有效，尚未在真实账号完成端到端测试。

## English

SiteInfo Viewer is a Manifest V3 browser popup that inspects the current website's sessionid, access token, refresh token and full Cookie header. No account, no background upload, no stored credentials. Install by loading the unzipped folder in Chrome / Edge developer mode.

It does not read localStorage, bypass login or collect other sites. Values are not validated as still valid; keep credentials private and mind clipboard history.
