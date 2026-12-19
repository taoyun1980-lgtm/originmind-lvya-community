<div align="center">

# OriginMind · Lvya (Open-Core Community Edition)

**Minimalist Conversational ERP, CRM, 7-Item Margin Quoting & Bespoke H5 Roadbook Workspace for Boutique Travel Agencies**

[🌐 Try Managed Cloud (Free Starter Tier Included)](https://api.theboyboy.com/travel/intro.html) · [中文文档](./README.md)

</div>

---

## Overview

Boutique travel agencies and independent travel designers spend hours juggling WeChat chats, Excel margin sheets, PPT itineraries, and payment logs. **OriginMind · Lvya (Community Edition)** is a lightweight, zero-bloat Open-Core workspace built on Node.js + built-in SQLite:

- **7-Item Cost & True Selling-Price Margin Calculator**: Uses `sellingPrice = costTotal / (1 - marginRate)` so you never confuse markup with gross margin.
- **CRM Leads & Order Ledger**: Local SQLite WAL persistence with zero external database setup.
- **Mobile-First H5 Roadbook Generator**: Publish clean mobile itineraries at `/p/:slug` ready to share with travelers.
- **BYOK Single-Turn AI Itinerary Advisor**: Bring your own OpenAI-compatible API key (DeepSeek, Qwen, OpenAI).

## Quick Start

```bash
npm install
npm start
# Open http://localhost:3090
```

Or with Docker:

```bash
cp .env.example .env
docker compose up -d
```

## Cloud Pro & Enterprise

Looking for **multi-step conversational Agent dry-run execution**, **5 luxury roadbook themes with client feedback loop & white-label branding**, **automated Xiaohongshu social-media image generation**, and **multi-tenant RBAC (Boss / Sales / Ops / Finance) with audited financial closing**?

👉 Start with the **Free Cloud Starter Tier (zero setup, monthly AI credits included)** at https://api.theboyboy.com/travel/intro.html or contact `contact@originmindtech.com`.

## License

[Apache-2.0](./LICENSE)
