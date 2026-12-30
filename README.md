# 輔大醫院骨科 張書豪醫師 — 個人網站

微創人工關節置換衛教站。純靜態 HTML/CSS/JS，無框架依賴，GitHub Pages 直接可用。
跨 AI 協作規範見 [COLLABORATION.md](COLLABORATION.md)。

## 結構

```
index.html          首頁（醫師介紹、專長、精選衛教、最新消息）
education.html      衛教專欄列表（含分類篩選）
articles/*.html     衛教文章頁
news.html           最新消息
clinic.html         門診資訊（待醫師提供確切時間地點）
en/index.html       英文版骨架
assets/             style.css / main.js / images/
content/articles/   衛教文 Markdown 供稿（ChatGPT/Gemini 寫這裡）
content/news/       最新消息 Markdown 供稿
sitemap.xml         上線後把 example.com 換成正式網域
robots.txt
```

## 本機預覽

```bash
cd dr-chang-website
python3 -m http.server 8000
# 瀏覽器開 http://localhost:8000
```

## 發布到 GitHub Pages（免費）

1. 在 GitHub 建一個新 repo（例如 `dr-chang-website`，公開）。
2. 本機 repo 加上 remote 並 push：
   ```bash
   git remote add origin https://github.com/<你的帳號>/dr-chang-website.git
   git push -u origin main
   ```
3. GitHub repo → Settings → Pages → Source 選 `main` 分支根目錄 → Save。
4. 約一分鐘後網站上線：`https://<你的帳號>.github.io/dr-chang-website/`

## 自訂網域（選配）

- 買網域（例如 drchangjoint.com）一年約 NT$300–500，託管本身免費。
- 在網域商 DNS 加 CNAME 指向 `<你的帳號>.github.io`，再到 Settings → Pages 填入網域並啟用 HTTPS。
- 上線後記得把 `sitemap.xml`、`robots.txt` 裡的 `example.com` 換成正式網域。
