# Netlify + Supabase 部署指南

本指南将帮助您在Netlify上部署LOL Player Profile Website项目，并连接到Supabase数据库。

## 前提条件

- 已创建GitHub账户并拥有项目仓库
- 已创建Supabase账户并设置数据库
- 已创建Netlify账户

## 步骤1：准备项目

### 1.1 确保项目包含必要文件

- `.env` 和 `.env.local` 文件（已配置Supabase URL和密钥）
- `.gitignore` 文件（已配置忽略敏感文件）
- `package.json` 中的构建脚本（`vite build`）

### 1.2 确保仓库已推送到GitHub

项目应已推送到GitHub仓库：https://github.com/jinyouyuan512/zuoye.git

## 步骤2：连接Netlify与GitHub

1. 访问 [Netlify官网](https://www.netlify.com/) 并登录
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "GitHub" 作为源代码提供者
4. 授权Netlify访问您的GitHub账户
5. 搜索并选择您的仓库：`jinyouyuan512/zuoye`

## 步骤3：配置Netlify构建设置

### 3.1 基本构建设置

在构建和部署设置页面：

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Base directory**: 留空（默认为根目录）

### 3.2 环境变量配置

在同一页面的 "Environment variables" 部分，添加以下环境变量：

| 变量名 | 变量值 |
|--------|--------|
| `VITE_SUPABASE_URL` | https://ripagdstsidypbmccprs.supabase.co |
| `VITE_SUPABASE_ANON_KEY` | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJpcGFnZHN0c2lkeXBibWNjcHJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MzcwNDEsImV4cCI6MjA3OTAxMzA0MX0.WPfPZI8dfv2ZhcHBtVcagfxAewantnKha9NmmbJjeig |

> 注意：这些是项目中已配置的Supabase密钥，在生产环境中请确保使用正确的密钥。

## 步骤4：部署项目

1. 点击 "Deploy site" 开始部署过程
2. Netlify将自动克隆您的仓库，安装依赖，构建项目，并部署
3. 部署完成后，您将获得一个Netlify生成的URL（例如：`your-site-name.netlify.app`）

## 步骤5：配置自定义域名（可选）

如果需要自定义域名：

1. 在Netlify站点设置中，点击 "Domain settings"
2. 点击 "Add custom domain"
3. 输入您的域名并按照指示配置DNS设置
4. 启用HTTPS以获取SSL证书

## 步骤6：设置持续部署

Netlify默认已配置持续部署，当您推送到GitHub仓库时，Netlify将自动重新构建和部署您的站点。

## 步骤7：测试部署

1. 访问您的Netlify站点URL
2. 测试所有功能，确保与Supabase数据库的连接正常
3. 检查是否有任何错误或警告

## 故障排除

### 常见问题

1. **构建失败**：
   - 检查构建日志以获取详细错误信息
   - 确保所有依赖都在package.json中正确列出

2. **Supabase连接问题**：
   - 验证环境变量是否正确配置
   - 检查Supabase项目设置中的API密钥
   - 确保Supabase项目没有IP限制或访问控制问题

3. **404错误**：
   - 检查"Publish directory"设置是否为`dist`
   - 确保构建过程生成了正确的静态文件

## 安全注意事项

- 不要在代码中硬编码敏感信息
- 确保在Netlify中正确配置环境变量
- 定期更新依赖以修复安全漏洞

---

部署完成后，请确保定期备份您的数据并监控应用性能。