# 青岚造物 · QINGLAN — 东方意境数字艺术长卷作品集主站

融合 **《千里江山图》矿物青绿美学、宣纸纤维肌理、朱砂印章、昼夜双境实时 Canvas 山水画布** 与 **「外艺内商」六幕接单转化闭环** 的独立数字造物工作室主站。

---

## 核心特性

- **实时流动青绿山水画布**：自研 HTML5 2D Canvas 5 层矿物青绿层峦 + 层间漂浮云岚 + 流金微尘，支持滚动/鼠标视差及 900ms 昼夜色彩平滑插值化境（`宣纸青绿` ↔ `夜墨青岚`）。
- **水墨涟漪交互层**：桌面端极克制的宣纸水墨微痕与点击墨晕涟漪，支持一键开关并自动尊重 `prefers-reduced-motion`。
- **完整中英双语引擎（中 / EN）**：全站导航、作品复盘弹窗、服务矩阵、约稿表单与 Toast 提示一键无刷新切换并持久化。
- **「外艺内商」典藏展陈**：内置 **AURA**（3D 声学定制微缩界面）、**PulseOps**（SaaS 实时营收看板微缩界面）、**SynthFlow**（AI 节点 DAG 工作流微缩界面）三套可点击交互预览窗，并支持一键展开深度系统架构复盘弹窗。
- **零报错双模约稿转化闭环**：配置 Webhook 可真实提交；未配置时自动生成排版精美的结构化项目需求单，支持一键复制发微信或调起邮件发送。

---

## 30 秒替换为你的个人信息与真实项目链接清单

所有可定制数据均集中于以下两个文件，无需翻找各个组件：

1. **修改工作室资料、联系方式、档期与报价** → `src/config/profile.ts`
   - `STUDIO_PROFILE.studio`：工作室名号、朱砂印章刻字、竖排题识、所在坐标
   - `STUDIO_PROFILE.availability`：当前开放档期状态文案
   - `STUDIO_PROFILE.contact`：邮箱、微信号、GitHub 地址、可选 `formWebhookUrl`（Formspree / Resend / 飞书 Webhook）
   - `STUDIO_PROFILE.services`：三大服务方向交付物、周期与参考预算区间
   - `STUDIO_PROFILE.testimonials`：精选客户合作寄语

2. **修改 3 件旗舰作品链接、演示账号与实景截图** → `src/data/projects.ts`
   - 替换 `liveUrl`（线上部署地址）与 `repoUrl`（源码仓库地址）
   - 替换 `demoCredentials`（演示账号与密码）
   - 可选：将真实截图放入 `public/previews/` 并填入 `previewImage: '/previews/aura.webp'`，即可自动替换内置微缩交互预览窗

---

## 本地运行与一键上线

```bash
# 安装依赖
npm install

# 本地开发预览
npm run dev

# 类型检查与生产构建
npm run lint
npm run build
```

### 一键免费部署
项目已内置 `vercel.json` 与 `netlify.toml` SPA 路由重写配置：
- **Vercel**：将 `projects/qinglan-portfolio/` 推至 GitHub 后在 Vercel 导入即可 1 分钟上线。
- **Netlify**：连接仓库，Build Command 填 `npm run build`，Publish Directory 填 `dist`。
