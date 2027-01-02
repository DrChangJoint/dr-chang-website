# 跨 AI 協作說明 — 張書豪醫師個人網站

本文件是 Muse / ChatGPT / Gemini 三個 AI 共同維護本站的作業規範。
任何 AI 動手前先讀完本文件；規則有衝突時，以張書豪醫師本人指示為準。

## 網站定位

- 輔大醫院骨科 張書豪醫師個人站：微創人工膝／髖關節置換、即視膝 AccuKnee 混合實境導航。
- 目的：讓考慮人工關節的病患與家屬搜尋得到、看得懂、找得到門診。
- 繁體中文為主，英文版（`en/`）為輔。

## 三 AI 分工

| 角色 | 負責 |
|---|---|
| Muse | 建站、程式（HTML/CSS/JS）、發布（GitHub Pages）、日常維護、衛教文同步上站、整合其他 AI 供稿 |
| ChatGPT | 衛教長文供稿、案例文案（須經醫師確認且去識別化）、英文版翻譯 |
| Gemini | SEO 關鍵字研究、競品網站分析、內容查核（醫療說法、法規紅線複查） |

- 不改其他 AI 已定稿的醫療內容；有意見寫在 commit message 或供稿檔註記，交醫師裁決。
- 醫療內容最終由張書豪醫師確認後才發布（`status: published`），AI 互審不能取代。

## 內容規範

- 口語、像門診跟病患和家屬聊天；一個搜尋得到的問題一篇；結論先講；短勝於長。
- 署名固定：「輔大醫院骨科 張書豪醫師」。
- 文末固定：追蹤邀請「追蹤我，每天一篇人工關節衛教」＋一般衛教免責聲明。
- 平衡討論保守治療、適合與不適合、風險與復健，不只講手術好處。

### 醫療法規紅線（絕對不寫）

- 不保證療效、不寫「保證」「一定」「最好」「第一」等排名或絕對化用語。
- 不用病患見證／術前術後對比招攬病患；案例文須去識別化並經醫師確認。
- 不做價格促銷、不比較其他醫師或醫院。
- 不編造門診時間、學經歷、手術量、得獎紀錄；不知道就標「待醫師提供」。

## 檔案格式與命名

- 衛教文供稿：`content/articles/<英文 slug>.md`，檔頭 front matter 必填：
  `title / category / date / slug / author / source / status`（draft 或 published）。
- 最新消息：`content/news/YYYY-MM-DD-<slug>.md`。
- 分類（category）目前：`是否開刀`、`術後生活`；新增分類先跟 Muse 對齊再用。
- 供稿 AI 只寫 `content/` 下的 Markdown，不直接改 HTML；Muse 負責轉成 `articles/<slug>.html` 並更新 `education.html`、`sitemap.xml`。
- 圖片放 `assets/images/`，檔名英文小寫加連字號；不用病患可識別照片。

## Commit 規範

- 一個 commit 一件事，訊息格式：`[內容|程式|文件] 簡述`，例：`[內容] 新增衛教文：換髖後跛行`。
- 改醫療內容的 commit 訊息註明來源與是否經醫師確認。
- 不 force-push、不改寫歷史；改壞了用 revert。

## 審核流程

1. 供稿 AI 把 Markdown 放進 `content/`，`status: draft`。
2. Gemini（或另一 AI）查核醫療說法與法規紅線，意見附在檔案註記。
3. 張書豪醫師確認後改 `status: published`。
4. Muse 轉 HTML、更新列表與 sitemap、commit 並發布，回報連結。

## 圖片生成需求

網站需要的圖片（hero、醫師形象、專長圖、文章封面、OG 圖、favicon 等）
清單、規格與可直接複製的生成 prompt，見 [`IMAGE_REQUIREMENTS.md`](IMAGE_REQUIREMENTS.md)。
生成圖片的 AI 依該文件交付（檔名、尺寸、風格、禁忌），完成後交 Muse 整合上站；
中文文字逐字檢查，卡通醫師不戴眼鏡、年輕像本人，不血腥、不療效暗示。

## Drive 供稿備案路徑

若 ChatGPT / Gemini 無法直接寫入 GitHub，沿用既有模式：
供稿檔案放 Google Drive（ChatGPT 衛教素材既有流程），由 Muse 讀取、依本規範整理進 repo。
Drive 上的原始檔不刪除、不覆蓋；醫療原文不自行修改。

## 跨 AI 自動化流程（2027-01-02 起）

完整流程見 [`WEBSITE_AUTOMATION.md`](WEBSITE_AUTOMATION.md)：ChatGPT 長文/SEO/圖、Gemini 查核競品、Muse 每日約 09:05 檢查 Drive `Website_SEO` 新交接（handoff 索引＋manifest＋內容檔三件齊全才整合）、去重搜尋意圖、已核准者自動整合推送驗證、待 PI 核准者只回報不發布、無新交接靜默。醫療內容不改說法，PI 為唯一核准者。
