# CJ Benchmark — V13 Self-Growing Database

以 CJ Benchmark V12（2026-12-22）為基礎的獨立更新套件，保留版面、動畫、原有資料和素材。新資料從 auto-data.js 追加，並透過 GitHub Actions 每日更新。未部署至線上網站。

**安裝、首次測試、每日排程、停止與復原：請閱讀 V13_UPDATE_GUIDE.md。**

## 檔案結構

- `index.html` — 網站入口
- `style.css`, `studio.css`, `intro.css` — 視覺設計、版面與開場樣式
- `intro.js`, `portrait-motion.js`, `head-turn.js` — 球形資料卡、人物動畫、轉頭與進場動畫
- `app.js`, `catalog-ui.js` — 網站主程式、搜尋、篩選、收藏、比較及 Moodboard 等現有功能
- `data.js`, `catalog-data.js` — 現有靜態資料庫：85 筆設計參考、14 個品牌、10 個完整建檔車系、19 個發表／年式階段、52 個版本／規格記錄
- `taxonomy.js`, `component-icons.js` — Interior、Exterior、CMF 分類與圖示
- `i18n.js` — English、日本語、繁體中文、한국어
- `assets/` — 130 個原有素材（車款照片、動畫圖片、頭部角度圖集、背景等）

本網站沒有套件安裝或編譯步驟。為便於 GitHub Pages 與 Cloudflare Pages 部署，原本的 dist/ 內容已直接放至 ZIP 最上層，網站檔案本身保持逐位元一致。另加入本說明、.nojekyll 及 .gitignore。

## 快速預覽（本機）

解壓縮後，在包含 index.html 的資料夾開啟終端機：

```sh
python -m http.server 8000
```

瀏覽 http://localhost:8000 。建議以本機 HTTP 伺服器預覽，避免 file:// 對動畫及瀏覽器儲存功能造成限制。

## GitHub Pages 部署

1. 在 GitHub 建立 Repository，例如 cj-benchmark。若使用 GitHub Free，GitHub Pages 需要公開 Repository。
2. 解壓縮 ZIP，將 index.html、所有 JS/CSS、assets/、.nojekyll 等完整內容放在 Repository 根目錄（不要再包一層資料夾）。
3. Commit 並 Push 至 main 分支。
4. 開啟 Repository 的 Settings → Pages，Source 選 Deploy from a branch。
5. Branch 選 main、資料夾選 /(root)，儲存。
6. 等待 GitHub Pages 發布，使用 GitHub 提供的網站網址。

官方文件：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Cloudflare Pages 部署

1. 將同一份解壓縮內容推送至 GitHub Repository。
2. 在 Cloudflare 後台的 Workers & Pages 建立 Pages 專案，選擇 Import an existing Git repository。
3. 選擇 CJ Benchmark Repository。
4. Build settings 建議如下：

| 設定 | 值 |
| --- | --- |
| Production branch | main |
| Framework preset | None |
| Build command | exit 0（或留空） |
| Root directory | 留空（Repository 根目錄） |
| Build output directory | . |
| Environment variables | 不需要 |

5. 選擇 Deploy，發布完成後使用 Cloudflare 提供的 pages.dev 網址。
6. 未來只要 push 更新至 GitHub，已連接的 Cloudflare Pages 專案就能重新部署。

官方文件：
https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
https://developers.cloudflare.com/pages/configuration/build-configuration/

## 資料和安全說明

- 原有資料庫存於 JavaScript；包含現有車系、年式、版本、照片分類及原始資料來源。所有站內原有照片及人物動畫素材均已打包。
- 收藏、比較清單、個人 Moodboard、使用者額外上傳的資料及自訂人物照片等，依原設計儲存在各個瀏覽器的 localStorage；不會隨 ZIP 或跨網域／跨裝置同步。這並非遠端 SQL 資料庫。
- 網站前端不需要 API 金鑰、伺服器或登入。ZIP 不包含 Git 歷史、遠端登入資訊、OpenAI Sites 專屬設定、私有憑證或本機瀏覽器資料。
- 原始照片來源與連結保留。公開部署或商業使用前，請確認相關第三方圖片的使用與再散布許可。
- 此 ZIP 是原始碼備份與部署套件，未代為在 GitHub 或 Cloudflare 發布。
