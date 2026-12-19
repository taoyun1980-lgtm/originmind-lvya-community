<div align="center">

# OriginMind · 旅芽（Open-Core 开源社区版）

**极简对话，统筹旅企运营全链路**  
面向精品定制旅行社与独立定制师的轻量 **ERP + CRM + 七项成本毛利报价 + H5 路书** 工作台

[🌐 免费在线体验云端版（无需部署）](https://api.theboyboy.com/travel/intro.html) · [🚀 5 分钟快速启动](#-5-分钟快速启动)

<br/>

<img src="./docs/assets/brand-film-preview.gif" alt="OriginMind · 旅芽 品牌宣传片预览" width="760" />

</div>

---

## 旗舰功能实拍预览

### 1. AI 助手「一句话多步演练」工作台（云端版核心能力 · 含永久免费额度）
把客户的一句微信需求丢进对话框，AI 自动拆解 **建线索 → 核定七项成本毛利报价 → 生成专属路书** 3 步演练计划，**确认前不写库、每步可微调/急停**，右侧实时同步待核对产出与微信回复话术：

<img src="./docs/assets/pro-ai-agent.png" alt="OriginMind · 旅芽 AI 助手多步演练工作台" width="100%" />

### 2. 高定专属 H5 路书（云端版） & 七项成本毛利报价台（开源社区版内置）

<table>
  <tr>
    <td width="64%" align="center">
      <img src="./docs/assets/workbench-quote.png" alt="七项成本与真实售价毛利报价器" />
      <br/><sub><b>开源社区版 · 七项成本与真实售价毛利报价器</b>（本地即开即用，杜绝加价率误算）</sub>
    </td>
    <td width="36%" align="center">
      <img src="./docs/assets/pro-luxury-roadbook.png" alt="云端版高定 H5 专属路书" />
      <br/><sub><b>云端版 · 高定免登录 H5 专属路书</b>（5 套视觉皮肤 · 付费版去水印换自家 Logo）</sub>
    </td>
  </tr>
</table>

---

## 为什么做「旅芽」？

传统旅行社 ERP 界面繁琐、动辄填写几十个表单字段；而精品定制工作室与独立定制师每天真实的工作流其实是：
**微信聊需求 → 建客户线索 → 核定七项成本算真实售价毛利 → 生成高定 H5 路书 → 收定金/尾款履约 → 顺手做小红书获客**。

本仓库是 **OriginMind · 旅芽** 的 **Open-Core 开源社区版**（Apache-2.0），开箱即用、零重型依赖，适合个人定制师、独立开发者与旅游科技团队本地自部署体验或二次开发。

---

## 核心功能（开源社区版）

- **七项成本与真实售价毛利报价器**：内置精准售价毛利公式 `总售价 = 七项总成本 ÷ (1 − 毛利率)`，彻底告别误把“加价率”当“毛利率”算错亏钱；支持一键复制微信报价话术并直转团单。
- **CRM 客户线索与团单台账**：基于 Node.js 原生 SQLite WAL 持久化落盘，无外部数据库依赖，启动即自带「巴塞罗那与锡切斯」示例数据。
- **基础版 H5 专属路书生成器**：生成手机端免登录分享链接（`/p/:slug`），直接发微信给客人预览。
- **单轮 AI 行程顾问（BYOK 自备 Key）**：支持填写您自己的 DeepSeek / 阿里云百炼 / OpenAI 兼容 API Key 进行单轮行程框架问答。

---

## 开源社区版 vs 官方云端版（含永久免费版）

不想自己买服务器、配域名和折腾 API Key？官方云端版提供 **¥0 永久免费体验版（每月自带免费 AI 额度）**，打开网页即可直接使用：👉 **[申请免费云端体验空间](https://api.theboyboy.com/travel/intro.html)**

| 能力维度 | 开源社区版（本仓库 · 自部署） | 官方云端版（免费版 / 工作室版 / 企业版） |
| :--- | :---: | :---: |
| 部署方式 | 需自备 Node 22+ 或 Docker | **0 部署，打开网页即用** |
| CRM 线索 + 七项成本毛利报价 + 团单 | ✅ 完整可用 | ✅ 完整可用（含强制核对防错） |
| AI 助手能力 | 单轮问答（需自备 API Key） | **一句话多步演练 Agent 引擎（建档+报价+路书串联、随时急停、免配 Key）** |
| 客户专属 H5 路书 | 1 套基础皮肤（带社区版角标） | **5 套高定视觉皮肤 + 客户回传原址微调 + 微信长图 + 付费版去水印换自家 Logo** |
| 小红书 3:4 获客图文自动配图 | ❌ | ✅ **路书一键转小红书（4 套结构 × 4 套版式 × 自动配图）** |
| 多角色权限与财务关账 | 单人本地模式 | ✅ **老板 / 销售 / 计调 / 财务四岗隔离 + 实收凭证核销 + 财务关账 + 审计日志** |
| 数据加密与每日冷备 | 本地 SQLite | ✅ **游客证件 AES-256-GCM 加密 + 每日自动冷备** |

---

## 🚀 5 分钟快速启动

### 方式一：本地 Node.js 启动（推荐，需 Node >= 22.5）

```bash
git clone https://github.com/taoyun1980-lgtm/originmind-lvya-community.git
cd originmind-lvya-community
npm install
npm start
```

打开浏览器访问：`http://localhost:3090`

### 方式二：Docker Compose 一键启动

```bash
cp .env.example .env
# 可选：在 .env 中填入您的 DeepSeek / OpenAI API Key
docker compose up -d
```

打开浏览器访问：`http://localhost:3090`

---

## 商业合作与联系

- **官网与免费云端体验**：https://api.theboyboy.com/travel/intro.html
- **商务合作 / 私有化部署 / 代理咨询**：`contact@originmindtech.com`

## License

本社区版仓库采用 [Apache-2.0](./LICENSE) 协议开源。
