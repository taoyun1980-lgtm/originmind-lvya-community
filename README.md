<div align="center">

# OriginMind · 旅芽

### 极简对话，统筹旅企运营全链路

*告别繁复 ERP 表单——把客户微信需求放进对话框，串联客户沉淀、七项成本毛利报价、高定 H5 路书与社媒获客。*

<p>
  <a href="https://api.theboyboy.com/travel/intro.html"><img src="https://img.shields.io/badge/云端体验-永久免费版_¥0-0f766e?style=flat-square" alt="免费云端体验" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-111827?style=flat-square" alt="Apache-2.0" /></a>
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A5_22.5-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 22.5+" />
  <img src="https://img.shields.io/badge/Storage-SQLite_WAL_%E9%9B%B6%E5%A4%96%E9%83%A8%E4%BE%9D%E8%B5%96-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite WAL" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker Ready" />
</p>

<p>
  <a href="https://api.theboyboy.com/travel/intro.html"><b>🌐 免费在线体验云端版（0 部署）</b></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-5-分钟极速启动"><b>🚀 5 分钟本地启动</b></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-企业级安全加密与数据隔离"><b>🔐 安全与隔离架构</b></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-开源社区版-vs-官方云端版"><b>📊 版本对比</b></a>
</p>

<br/>

<img src="./docs/assets/brand-film-preview.gif" alt="OriginMind · 旅芽 AI 助手：微信截图与一句话需求实时拆解建线索、算七项报价与出路书" width="900" />

<sub>▲ <b>真实工作台演示</b>：放入客户微信截图/需求 → AI 实时拆解「建线索 + 七项成本报价 + 专属路书」3 步演练计划，确认前不写库、每步可微调</sub>

</div>

---

## 💡 为什么我们做了「旅芽」？

和几十家精品定制旅行社老板、独立定制师聊完之后，我们发现一个非常真实的行业现状：

- **传统旅行社 ERP 太重**：界面停留在十年前，建一个客户要填 30 多个字段，定制师根本不愿录，最后系统沦为摆设。
- **微信 + Excel + PPT 太割裂**：客户需求散落在聊天记录里、报价在 Excel 里拉公式、路书在 PPT 里熬夜排版、收款和地接成本记在备忘录里——**定制师 70% 的时间都耗在了来回复制粘贴上**。
- **毛利一不小心就算错亏钱**：地接核定成本 `¥24,000`，想要 **20% 售价毛利率**，很多人随手算 `24,000 × 1.2 = ¥28,800`（实际毛利仅 16.67%，一单白亏 ¥1,200）；精准售价公式应为 `24,000 ÷ (1 − 20%) = ¥30,000`。

**「OriginMind · 旅芽」** 用极简对话重构定制游全链路——让软件退到幕后，把时间还给真正有温度的行程打磨与客户陪伴。

```mermaid
flowchart LR
    A["💬 微信聊天 / 截图"] --> B["🤖 AI 多步演练计划<br/>(确认前不写库 · 可急停)"]
    B --> C["📇 CRM 客户线索"]
    B --> D["🧮 七项成本真实毛利报价"]
    B --> E["📱 高定免登录 H5 路书"]
    E --> F["✨ 客户回传意向微调"]
    D --> G["💳 实收核销 & 财务关账"]
    E --> H["📕 小红书 3:4 获客笔记"]
```

---

## ✨ 旗舰界面实拍预览

### 1. AI 助手「一句话多步演练」工作台（云端版核心 · 含永久免费额度）

> 把客户的一句微信或聊天截图放进对话框，AI 自动拆解 **01 客户线索 → 02 七项成本报价 → 03 生成专属路书** 3 步执行计划；**确认前绝不私自写库或外发**，支持字段级核对微调与随时急停，右侧实时产出微信回复话术与待核对卡片。

<img src="./docs/assets/pro-ai-agent.png" alt="OriginMind · 旅芽 AI 助手多步演练工作台" width="100%" />

### 2. 七项成本毛利报价台（开源社区版内置） & 高定 H5 专属路书（云端版）

<table>
  <tr>
    <td width="63%" align="center">
      <img src="./docs/assets/workbench-quote.png" alt="七项成本与真实售价毛利报价器" />
      <br/><sub><b>开源社区版 · 七项成本与真实售价毛利报价器</b><br/>内置精准售价毛利公式，一键复制微信报价单并直转 SQLite 团单</sub>
    </td>
    <td width="37%" align="center">
      <img src="./docs/assets/pro-luxury-roadbook.png" alt="云端版高定 H5 专属路书" />
      <br/><sub><b>云端版 · 高定免登录 H5 专属路书</b><br/>5 套高定视觉皮肤 · 客户回传闭环 · 付费版去水印换自家 Logo</sub>
    </td>
  </tr>
</table>

---

## 🔐 企业级安全、加密与数据隔离

旅行社的**客户联系方式、地接底价与游客护照/身份证**属于核心商业机密与高度敏感个人信息。旅芽云端商业版全系标配 B2B 企业级安全红线：

| 安全维度 | 实现机制 | 业务保障 |
| :--- | :--- | :--- |
| **双层租户数据隔离** | 全表 `tenant_id` 强校验 + 独立媒体存储目录 + 防越权注入拦截 | 不同旅行社之间 **100% 严格隔离**；同社内部销售按归属人隔离，**杜绝撞单与飞单** |
| **四岗最小权限（RBAC）** | 原生内置 **老板 / 销售 / 计调 / 财务** 四类角色边界 | 销售不碰财务核销与底价，财务专注收款对账与关账，权责清晰 |
| **敏感信息强加密落盘** | 游客证件 **AES-256-GCM** 密文入库 · **Scrypt** 密码哈希 · **HMAC** 会话 | 即使底层数据文件泄露也无法还原明文证件，前端按角色自动脱敏 |
| **AI 护栏与全链路审计** | 演练计划确认前不写库 · 关键财务/开单动作强制二次核对 | 全量写入**操作审计日志**，杜绝 AI 幻觉误操作与糊涂账 |
| **数据主权与自动冷备** | 随时一键导出 CSV/对账单 · 服务端每日原子级自动冷备 | 数据 100% 归属旅行社自身，支持大社独立私有化部署 |

---

## 📊 开源社区版 vs 官方云端版

本仓库为 **Open-Core 开源社区版（Apache-2.0）**，零外部数据库依赖、5 秒可本地运行，适合个人定制师、独立开发者体验与二次开发。  
如果你不想折腾服务器、域名和 API Key，官方云端版已开放 **¥0 永久免费体验版（含月度免费 AI 额度）**：👉 **[点击免费申请云端体验空间](https://api.theboyboy.com/travel/intro.html)**

| 能力维度 | 开源社区版（本仓库 · 自部署） | 官方云端版（免费版 / 工作室版 / 企业版） |
| :--- | :---: | :---: |
| 部署与维护 | 需自备 Node 22+ 或 Docker | **0 部署，打开网页即用** |
| CRM 线索 + 七项成本毛利报价 + 团单 | ✅ 完整可用 | ✅ 完整可用（含开单防错强制核对） |
| AI 助手能力 | 单轮问答（需自备 API Key） | **一句话多步演练 Agent（建档+报价+路书串联、随时急停、免配 Key）** |
| 客户专属 H5 路书 | 1 套经典皮肤（带社区版角标） | **5 套高定视觉皮肤 + 客户回传原址微调 + 微信高清长图 + 付费去水印换 Logo** |
| 小红书 3:4 获客图文 | ❌ | ✅ **路书一键转小红书（4 套结构 × 4 套版式 × 自动配图）** |
| 真实车程与全球天气核验 | ❌ | ✅ **高德实时驾车里程 + 和风/全球 7 天天气联网核验** |
| 多租户安全与财务关账 | 单人本地 SQLite | ✅ **双层隔离 + 四岗 RBAC + AES-256-GCM 证件加密 + 财务实收关账 & 审计** |

---

## 🚀 5 分钟极速启动（开源社区版）

启动即自带「**巴塞罗那与锡切斯 7 天 6 晚**」示例线索与 H5 路书，无需配置任何外部数据库。

### 方式一：本地 Node.js 启动（推荐，需 Node.js >= 22.5）

```bash
git clone https://github.com/taoyun1980-lgtm/originmind-lvya-community.git
cd originmind-lvya-community
npm install
npm start
```

启动成功后，浏览器访问：`http://localhost:3090`

### 方式二：Docker Compose 一键启动

```bash
git clone https://github.com/taoyun1980-lgtm/originmind-lvya-community.git
cd originmind-lvya-community
cp .env.example .env
# 可选：在 .env 中填入您的 DeepSeek / 阿里云百炼 / OpenAI API Key
docker compose up -d
```

启动成功后，浏览器访问：`http://localhost:3090`

---

## 🗺️ 社区版路线图

- [x] 七项成本与精准售价毛利报价器（杜绝加价率误算）
- [x] 本地 SQLite WAL 轻量 CRM 线索与团单台账
- [x] 手机端免登录 H5 专属路书生成器
- [x] BYOK 自备 Key 单轮 AI 行程顾问（兼容 DeepSeek / 通义千问 / OpenAI）
- [ ] 支持导入/导出 CSV 线索与团单明细
- [ ] 更多社区共建的 H5 路书开源皮肤主题（欢迎 PR！）

---

## 🤝 交流、合作与支持

- **免费云端体验 / 官网**：https://api.theboyboy.com/travel/intro.html
- **商务合作 / 私有化部署 / 行业代理**：`contact@originmindtech.com`
- **问题反馈与建议**：欢迎直接提交 [GitHub Issue](https://github.com/taoyun1980-lgtm/originmind-lvya-community/issues)

<div align="center">

如果这个项目帮到了你或你的旅行社团队，欢迎点一颗 **⭐ Star** 支持我们持续迭代！

*Apache-2.0 License © 2026 OriginMind Tech*

</div>
