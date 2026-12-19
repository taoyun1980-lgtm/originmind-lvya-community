import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'
import express from 'express'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DATA_DIR = path.resolve(process.env.LVYA_DATA_DIR || path.join(ROOT_DIR, 'data'))
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const PORT = Number(process.env.PORT || 3090)

fs.mkdirSync(DATA_DIR, { recursive: true })
const db = new DatabaseSync(path.join(DATA_DIR, 'lvya-community.sqlite'))
db.exec('PRAGMA journal_mode = WAL;')

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    contact TEXT DEFAULT '',
    destination TEXT NOT NULL,
    headcount INTEGER NOT NULL DEFAULT 2,
    travel_dates TEXT DEFAULT '',
    budget TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    notes TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    lead_id TEXT DEFAULT '',
    customer_name TEXT NOT NULL,
    destination TEXT NOT NULL,
    departure_date TEXT DEFAULT '',
    headcount INTEGER NOT NULL DEFAULT 2,
    cost_total REAL NOT NULL DEFAULT 0,
    margin_rate REAL NOT NULL DEFAULT 20,
    contract_amount REAL NOT NULL DEFAULT 0,
    deposit_due REAL NOT NULL DEFAULT 0,
    deposit_paid REAL NOT NULL DEFAULT 0,
    final_paid REAL NOT NULL DEFAULT 0,
    costs_json TEXT DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'pending_deposit',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS roadbooks (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    agency_name TEXT NOT NULL DEFAULT '定制旅行工作室',
    title TEXT NOT NULL,
    destination TEXT NOT NULL,
    days_label TEXT DEFAULT '7天6晚',
    price_label TEXT DEFAULT '',
    foreword TEXT DEFAULT '',
    days_json TEXT NOT NULL DEFAULT '[]',
    includes_json TEXT NOT NULL DEFAULT '[]',
    excludes_json TEXT NOT NULL DEFAULT '[]',
    advisor_name TEXT DEFAULT '专属定制师',
    advisor_contact TEXT DEFAULT '',
    views INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
`)

// Seed one realistic starter example on first boot so users immediately see how it works
const leadCount = db.prepare('SELECT COUNT(*) AS c FROM leads').get().c
if (leadCount === 0) {
  const now = new Date().toISOString()
  db.prepare(
    'INSERT INTO leads (id, customer_name, contact, destination, headcount, travel_dates, budget, status, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(
    'lead-demo-1',
    '林女士（与妈妈）',
    '微信直连',
    '巴塞罗那 + 锡切斯',
    2,
    '7天6晚',
    '人均 ¥15,000（不含机票）',
    'quoted',
    '妈妈喜欢海、行程不想太赶，专门留出一个下午坐火车去锡切斯海边喝咖啡看海。',
    now
  )
  db.prepare(
    'INSERT INTO roadbooks (id, slug, agency_name, title, destination, days_label, price_label, foreword, days_json, includes_json, excludes_json, advisor_name, advisor_contact, views, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)'
  ).run(
    'rb-demo-1',
    'barcelona-sitges-demo',
    '拾光定制旅行',
    '和妈妈去看海 · 巴塞罗那与锡切斯慢游',
    '巴塞罗那 + 锡切斯',
    '7天6晚',
    '人均 ¥15,000（不含国际机票）',
    '不必把行程排得满满当当。前两天从容欣赏高迪建筑，第三天午后沿地中海海岸线坐火车去锡切斯，把一整个下午留给海风与咖啡。',
    JSON.stringify([
      { day: 1, title: '抵达巴塞罗那 · 凯旋门日落散步', desc: '专车接机入住扩展区精品酒店，傍晚在凯旋门红砖大道拍第一张母女合照。' },
      { day: 2, title: '米拉之家与圣家堂 · 高迪光影慢游', desc: '上午预约免排队入场圣家堂，午后在格拉西亚大道漫步看米拉之家曲线立面。' },
      { day: 3, title: '沿海火车抵达锡切斯 · 留一下午看海', desc: '乘坐地中海沿海小火车 40 分钟抵达白色海滨小镇，在海边长椅和咖啡馆慢慢度过整个下午。' },
    ]),
    JSON.stringify(['全程独立专车与中文司导', '6 晚精选景观酒店含双早', '高迪核心景点免排队预约门票']),
    JSON.stringify(['往返国际机票与签证费', '个人自由消费与小费']),
    '林顾问',
    'WeChat: lvya_demo',
    now
  )
}

function escapeHtml(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/**
 * True selling-price gross margin formula:
 * sellingPrice = costTotal / (1 - marginRate / 100)
 */
export function calculateSevenItemQuote(costs = {}, marginRate = 20, headcount = 2) {
  const keys = ['transport', 'vehicle', 'hotel', 'tickets', 'meals', 'guide', 'insuranceOther']
  let costTotal = 0
  for (const k of keys) {
    const v = Math.max(0, Number(costs[k]) || 0)
    costTotal += v
  }
  const margin = Math.min(80, Math.max(0, Number(marginRate) || 0))
  const people = Math.max(1, Math.round(Number(headcount) || 1))
  const contractAmount = margin >= 100 ? costTotal : Math.round(costTotal / (1 - margin / 100))
  const grossProfit = Math.max(0, contractAmount - costTotal)
  const perPerson = Math.round(contractAmount / people)
  return { costTotal, marginRate: margin, headcount: people, contractAmount, grossProfit, perPerson }
}

function renderCommunityRoadbookHtml(rb) {
  const days = JSON.parse(rb.days_json || '[]')
  const includes = JSON.parse(rb.includes_json || '[]')
  const excludes = JSON.parse(rb.excludes_json || '[]')
  const daysHtml = days
    .map(
      (d) => `
      <div class="day-card">
        <div class="day-kicker">DAY ${String(d.day).padStart(2, '0')}</div>
        <h3>${escapeHtml(d.title)}</h3>
        <p>${escapeHtml(d.desc)}</p>
      </div>`
    )
    .join('')
  const incHtml = includes.map((x) => `<li><span>✓</span>${escapeHtml(x)}</li>`).join('')
  const excHtml = excludes.map((x) => `<li><span>·</span>${escapeHtml(x)}</li>`).join('')

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(rb.title)} · ${escapeHtml(rb.agency_name)}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #EFECE6; color: #1A1917; font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif; line-height: 1.65; }
    .shell { max-width: 520px; margin: 0 auto; min-height: 100vh; background: #FAF7F2; padding-bottom: 56px; box-shadow: 0 20px 60px rgba(0,0,0,0.08); }
    .topbar { padding: 16px 22px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E7E1D6; background: #FAF7F2; position: sticky; top: 0; }
    .brand { font-size: 13px; font-weight: 600; letter-spacing: 0.04em; }
    .tag { font-size: 10px; letter-spacing: 0.14em; color: #A67C52; font-weight: 600; }
    .hero { padding: 44px 24px 32px; background: linear-gradient(155deg, #22262B 0%, #342E27 60%, #191816 100%); color: #FFF; }
    .pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
    .pill { font-size: 11px; padding: 3px 10px; border-radius: 999px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.22); }
    .hero h1 { font-size: 25px; font-weight: 700; line-height: 1.28; }
    .price-bar { margin: -16px 20px 0; background: #FFF; border: 1px solid #E7E1D6; border-radius: 14px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 10px 26px rgba(0,0,0,0.05); }
    .foreword { margin: 20px 20px 0; padding: 14px 16px; background: #FFF; border-left: 3px solid #A67C52; border-radius: 10px; font-size: 13.5px; color: #4A4640; }
    .sec { padding: 24px 20px 0; }
    .kicker { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; color: #A67C52; margin-bottom: 12px; }
    .day-card { background: #FFF; border: 1px solid #E7E1D6; border-radius: 14px; padding: 16px; margin-bottom: 12px; }
    .day-kicker { font-size: 11px; font-weight: 700; color: #A67C52; letter-spacing: 0.08em; margin-bottom: 4px; }
    .day-card h3 { font-size: 15px; margin-bottom: 6px; }
    .day-card p { font-size: 13.5px; color: #4A4640; }
    .inc-box { background: #FFF; border: 1px solid #E7E1D6; border-radius: 14px; padding: 16px; display: grid; gap: 14px; }
    .inc-box ul { list-style: none; display: grid; gap: 6px; font-size: 13px; color: #4A4640; }
    .inc-box li { display: flex; gap: 8px; }
    .foot { padding: 28px 20px 8px; text-align: center; font-size: 11px; color: #9A9389; }
    .wm { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 8px auto 0; padding: 7px 14px; width: fit-content; border-radius: 999px; border: 1px solid #E7E1D6; background: #F2EDE4; color: #6E685F; font-size: 11px; text-decoration: none; }
    .wm strong { color: #1A1917; }
    .wm .cta { color: #A67C52; font-weight: 600; }
  </style>
</head>
<body>
  <main class="shell">
    <header class="topbar">
      <div class="brand">${escapeHtml(rb.agency_name)}</div>
      <div class="tag">BESPOKE ROADBOOK</div>
    </header>
    <section class="hero">
      <div class="pills">
        <span class="pill">📍 ${escapeHtml(rb.destination)}</span>
        <span class="pill">${escapeHtml(rb.days_label)}</span>
      </div>
      <h1>${escapeHtml(rb.title)}</h1>
    </section>
    ${
      rb.price_label
        ? `<div class="price-bar">
            <div><div style="font-size:11px;color:#8A8379">参考定制预算</div><div style="font-size:15px;font-weight:700">${escapeHtml(rb.price_label)}</div></div>
            <span style="font-size:11px;color:#A67C52;background:#F5EFE6;padding:4px 10px;border-radius:999px;font-weight:600">支持按喜好微调</span>
          </div>`
        : ''
    }
    ${rb.foreword ? `<div class="foreword">${escapeHtml(rb.foreword)}</div>` : ''}
    <section class="sec">
      <div class="kicker">ITINERARY · 每日慢游安排</div>
      ${daysHtml}
    </section>
    <section class="sec">
      <div class="kicker">DETAILS · 费用说明</div>
      <div class="inc-box">
        <div><div style="font-size:12.5px;font-weight:700;margin-bottom:6px">费用包含</div><ul>${incHtml}</ul></div>
        <div><div style="font-size:12.5px;font-weight:700;margin-bottom:6px">费用不含</div><ul>${excHtml}</ul></div>
      </div>
    </section>
    <div class="foot">${escapeHtml(rb.agency_name)} · 专属定制顾问：${escapeHtml(rb.advisor_name)} ${escapeHtml(rb.advisor_contact)}</div>
    <a class="wm" href="https://api.theboyboy.com/travel/intro.html" target="_blank" rel="noopener">
      <span>由 <strong>OriginMind · 旅芽</strong> 开源社区版生成</span>
      <span class="cta">体验云端 Pro 版 →</span>
    </a>
  </main>
</body>
</html>`
}

const app = express()
app.use(express.json({ limit: '2mb' }))
app.use(express.static(PUBLIC_DIR))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, edition: 'community', version: '1.0.0' })
})

// ---- CRM Leads ----
app.get('/api/leads', (_req, res) => {
  const leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all()
  res.json({ leads })
})

app.post('/api/leads', (req, res) => {
  const customerName = String(req.body?.customerName || '').trim()
  const destination = String(req.body?.destination || '').trim()
  if (!customerName || !destination) return res.status(400).json({ error: '请填写客户称呼与目的地' })
  const id = `lead-${crypto.randomUUID().slice(0, 8)}`
  const now = new Date().toISOString()
  db.prepare(
    'INSERT INTO leads (id, customer_name, contact, destination, headcount, travel_dates, budget, status, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(
    id,
    customerName,
    String(req.body?.contact || '').trim(),
    destination,
    Math.max(1, Math.round(Number(req.body?.headcount) || 2)),
    String(req.body?.travelDates || '').trim(),
    String(req.body?.budget || '').trim(),
    String(req.body?.status || 'new'),
    String(req.body?.notes || '').trim(),
    now
  )
  res.status(201).json({ lead: db.prepare('SELECT * FROM leads WHERE id = ?').get(id) })
})

app.delete('/api/leads/:id', (req, res) => {
  db.prepare('DELETE FROM leads WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---- 7-Item Cost Quote & Orders ----
app.post('/api/quote/calculate', (req, res) => {
  const result = calculateSevenItemQuote(req.body?.costs, req.body?.marginRate, req.body?.headcount)
  res.json(result)
})

app.get('/api/orders', (_req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all()
  res.json({ orders })
})

app.post('/api/orders', (req, res) => {
  const customerName = String(req.body?.customerName || '').trim()
  const destination = String(req.body?.destination || '').trim()
  if (!customerName || !destination) return res.status(400).json({ error: '请填写客户与目的地' })
  const q = calculateSevenItemQuote(req.body?.costs, req.body?.marginRate, req.body?.headcount)
  const depositDue = Math.max(0, Math.round(Number(req.body?.depositDue ?? q.contractAmount * 0.2)))
  const id = `LY-${new Date().toISOString().slice(0, 7).replace('-', '')}-${crypto.randomInt(100, 999)}`
  const now = new Date().toISOString()
  db.prepare(
    'INSERT INTO orders (id, lead_id, customer_name, destination, departure_date, headcount, cost_total, margin_rate, contract_amount, deposit_due, deposit_paid, final_paid, costs_json, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)'
  ).run(
    id,
    String(req.body?.leadId || ''),
    customerName,
    destination,
    String(req.body?.departureDate || ''),
    q.headcount,
    q.costTotal,
    q.marginRate,
    q.contractAmount,
    depositDue,
    JSON.stringify(req.body?.costs || {}),
    'pending_deposit',
    now
  )
  res.status(201).json({ order: db.prepare('SELECT * FROM orders WHERE id = ?').get(id) })
})

app.patch('/api/orders/:id/payment', (req, res) => {
  const existing = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: '未找到团单' })
  const depositPaid = Math.max(0, Number(req.body?.depositPaid ?? existing.deposit_paid))
  const finalPaid = Math.max(0, Number(req.body?.finalPaid ?? existing.final_paid))
  const nextStatus =
    depositPaid + finalPaid >= existing.contract_amount
      ? 'paid_full'
      : depositPaid >= existing.deposit_due
        ? 'confirmed'
        : 'pending_deposit'
  db.prepare('UPDATE orders SET deposit_paid = ?, final_paid = ?, status = ? WHERE id = ?').run(
    depositPaid,
    finalPaid,
    nextStatus,
    req.params.id
  )
  res.json({ order: db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id) })
})

// ---- Basic H5 Roadbooks ----
app.get('/api/roadbooks', (_req, res) => {
  const roadbooks = db.prepare('SELECT * FROM roadbooks ORDER BY created_at DESC').all()
  res.json({ roadbooks })
})

app.post('/api/roadbooks', (req, res) => {
  const title = String(req.body?.title || '').trim()
  const destination = String(req.body?.destination || '').trim()
  if (!title || !destination) return res.status(400).json({ error: '请填写路书标题与目的地' })
  const id = `rb-${crypto.randomUUID().slice(0, 8)}`
  const slug = `${crypto.randomUUID().slice(0, 8)}`
  const now = new Date().toISOString()
  db.prepare(
    'INSERT INTO roadbooks (id, slug, agency_name, title, destination, days_label, price_label, foreword, days_json, includes_json, excludes_json, advisor_name, advisor_contact, views, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)'
  ).run(
    id,
    slug,
    String(req.body?.agencyName || '定制旅行工作室').trim(),
    title,
    destination,
    String(req.body?.daysLabel || '7天6晚').trim(),
    String(req.body?.priceLabel || '').trim(),
    String(req.body?.foreword || '').trim(),
    JSON.stringify(Array.isArray(req.body?.days) ? req.body.days : []),
    JSON.stringify(Array.isArray(req.body?.includes) ? req.body.includes : []),
    JSON.stringify(Array.isArray(req.body?.excludes) ? req.body.excludes : []),
    String(req.body?.advisorName || '专属定制师').trim(),
    String(req.body?.advisorContact || '').trim(),
    now
  )
  res.status(201).json({ roadbook: db.prepare('SELECT * FROM roadbooks WHERE id = ?').get(id) })
})

app.get('/p/:slug', (req, res) => {
  const rb = db.prepare('SELECT * FROM roadbooks WHERE slug = ?').get(req.params.slug)
  if (!rb) return res.status(404).send('<h1>路书不存在</h1>')
  db.prepare('UPDATE roadbooks SET views = views + 1 WHERE id = ?').run(rb.id)
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(renderCommunityRoadbookHtml(rb))
})

// ---- Community Single-Turn BYOK AI Assistant ----
app.post('/api/ai/ask', async (req, res) => {
  const prompt = String(req.body?.prompt || '').trim()
  if (!prompt) return res.status(400).json({ error: '请输入旅行定制需求' })

  const apiKey = String(req.body?.apiKey || process.env.OPENAI_API_KEY || '').trim()
  const baseUrl = String(req.body?.baseUrl || process.env.OPENAI_BASE_URL || 'https://api.deepseek.com/v1')
    .trim()
    .replace(/\/+$/, '')
  const model = String(req.body?.model || process.env.OPENAI_MODEL || 'deepseek-chat').trim()

  if (!apiKey) {
    return res.status(400).json({
      error: '社区版需自备 OpenAI 兼容 API Key（DeepSeek / 通义千问 / OpenAI），或直接前往旅芽云端免费版免配置体验。',
    })
  }

  try {
    const r = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.5,
        messages: [
          {
            role: 'system',
            content:
              '你是 OriginMind · 旅芽（开源社区版）的旅行定制顾问。请根据用户输入的客户需求，用清晰中文输出：1) 客户需求摘要；2) 推荐每日节奏草案；3) 建议报价核算提醒。保持专业简洁。',
          },
          { role: 'user', content: prompt },
        ],
      }),
    })
    const data = await r.json()
    if (!r.ok) {
      return res.status(r.status).json({ error: data?.error?.message || '上游模型接口调用失败' })
    }
    const reply = data?.choices?.[0]?.message?.content || ''
    res.json({ reply, model })
  } catch (err) {
    res.status(500).json({ error: err?.message || '请求模型接口异常' })
  }
})

app.listen(PORT, () => {
  console.log(`OriginMind · 旅芽 (Open-Core Community Edition) running at http://localhost:${PORT}`)
})
