# 免费云部署说明

推荐方案：Render Free Web Service + Supabase 免费数据库。

这套 CRM 不是只把数据库放到云上。部署到 Render 后，前端页面和后端接口都会在同一个 Render 地址上运行：

- 前端页面：`https://你的-render域名/`
- 后端接口：`https://你的-render域名/api/health`
- 数据库：Supabase

## 为什么要接 Supabase

Render 免费服务的本地文件不是长期数据库。服务重启、休眠唤醒或重新部署后，在线新增的数据可能丢失。

现在 CRM 已经支持两种存储：

- 没有配置 Supabase：继续使用本机 `data/db.json`
- 配置了 Supabase：自动使用 Supabase 表 `crm_records`

## 1. 创建 Supabase 数据库

1. 登录 Supabase，新建一个 Project。
2. 打开 SQL Editor。
3. 把 `supabase-schema.sql` 里的内容复制进去执行。
4. 进入 Project Settings -> API，复制：
   - Project URL
   - service_role key

注意：`service_role key` 只能放在服务器环境变量里，不要放到前端页面或公开仓库。

## 2. 把本地 CRM 数据导入 Supabase

在 `local-crm` 目录下执行：

```powershell
$env:SUPABASE_URL="你的 Project URL"
$env:SUPABASE_SERVICE_ROLE_KEY="你的 service_role key"
npm run seed:supabase
```

也可以在 `local-crm` 目录新建 `.env` 文件，内容参考 `.env.example`。这样双击 `启动CRM.bat` 和执行 `npm run seed:supabase` 都会自动读取 Supabase 配置。

如果不想手动敲命令，可以双击 `setup-supabase.bat`，按提示输入 Supabase 的 Project URL 和 service_role key，它会自动生成 `.env` 并导入当前本地数据。

导入内容来自 `data/db.json`，包括客户、商机、项目、任务、人员等数据。

## 3. Render 部署参数

- Root Directory: `local-crm`
- Build Command: `npm install`
- Start Command: `npm start`
- Plan: `Free`

环境变量需要配置：

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NODE_VERSION` = `20`

项目已包含 `render.yaml`。连接 GitHub 仓库后，Render 可以自动读取配置；密钥仍然需要在 Render 后台手动填写。

部署成功后，不再访问 `http://localhost:3000/`，而是访问 Render 给你的公网地址。`localhost` 只代表你自己电脑上的本地版本。

## 3.1 上传到 GitHub

如果把 `local-crm` 作为单独仓库上传，可以双击 `push-to-github.bat`，输入你新建的 GitHub 仓库地址。

为了安全，`.env` 和 `data/db.json` 默认不会上传。`.env` 里有 Supabase 服务端密钥，`data/db.json` 里有本地客户数据。

如果你把整个父目录上传，Render 的 Root Directory 填 `local-crm`。

如果你只把 `local-crm` 这个目录作为仓库上传，Render 的 Root Directory 留空。

## 4. 部署后检查

打开：

```text
https://你的-render域名/api/health
```

如果返回：

```json
{"ok":true,"storage":"supabase"}
```

说明线上 CRM 已经连接到 Supabase。

如果返回 `local-json`，说明 Render 没有读到 Supabase 环境变量。
