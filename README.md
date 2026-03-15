# 📡 PriceWatch — Automated Price Tracker Dashboard

A price intelligence dashboard UI built to demonstrate automated e-commerce price monitoring. Tracks products across multiple platforms and sends alerts on price drops.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=flat&logo=playwright&logoColor=white)
![BeautifulSoup](https://img.shields.io/badge/BeautifulSoup4-4B8BBE?style=flat)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit-brightgreen?style=flat)](https://zaydensth.github.io/pricewatch-tracker/)

🌐 **[View Live Demo](https://zaydensth.github.io/pricewatch-tracker/)**

---

## ✨ Features

- 🔻 **Price drop alerts** — real-time notifications when tracked prices drop
- 📊 **Price history chart** — SVG-based 7/30/90 day price graph
- 📦 **Multi-platform tracking** — Amazon, BestBuy, Target, Walmart, Newegg
- ✅ **Back-in-stock alerts** — notifies when out-of-stock items return
- 🔴 **Live tracking indicator** — status dot shows active monitoring
- 📱 **Responsive dashboard** — works on all screen sizes

## 📊 Dashboard Overview

| Panel | Content |
|-------|---------|
| Hero Stats | Products tracked, uptime %, check interval, avg savings found |
| Tracked Products | Live list with current price + % change |
| Price Chart | Historical SVG chart with area fill |
| Alert Feed | Recent drops, rises, and back-in-stock events |

## 🛠️ Tech Stack

**Frontend (this repo):**
- HTML5, CSS3, Vanilla JavaScript
- SVG price chart rendering

**Backend (scraper engine):**
- Python 3.11
- Playwright (browser automation for JS-heavy sites)
- BeautifulSoup4 (static HTML parsing)
- Pandas (price history storage)
- SQLite (local database)
- SMTP (email alerts)
- GitHub Actions (scheduled scraping cron)

## 🚀 Quick Start

```bash
# View dashboard
open index.html

# Run scraper (Python backend)
pip install playwright beautifulsoup4 pandas
playwright install chromium
python scraper.py --url "https://target-site.com" --interval 300
```

## 📁 File Structure

```
price-tracker/
├── index.html    — Dashboard UI
├── style.css     — Dark theme & glassmorphism
└── script.js     — Interactive chart tabs & animations
```

## 👨‍💻 Author

**Andika Zulist** — Python Developer & Freelancer
Available for web scraping, price monitoring, and automation projects.
