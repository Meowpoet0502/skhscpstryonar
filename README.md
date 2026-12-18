# 紀文藝社 · 聖紀文畢業禮袍與原創旗袍 AI 多人實時 AR 試衣館

## 30 秒部署到 GitHub Pages（手機 / iPad / 電腦直接開實時鏡頭）

1. 登入 [GitHub](https://github.com/)，按右上角 **+** → **New repository**，輸入專案名稱（例如 `guofeng-ar-tryon`），選 **Public** 後按 **Create repository**。
2. 進入新建的 Repository，按 **uploading an existing file**（或 **Add file → Upload files**）。
3. 解壓本壓縮包後，將 **`index.html`** 與 **`.nojekyll`** 拖放上載，按 **Commit changes**。
4. 進入 **Settings → Pages**：
   - **Source** 選擇 `Deploy from a branch`
   - **Branch** 選擇 `main` / `/ (root)`，按 **Save**。
5. 等待約 30–60 秒，上方就會出現獨立 HTTPS 網址：
   `https://<你的GitHub用戶名>.github.io/<專案名稱>/`
   用 **iPhone / iPad（Safari 或 Chrome）** 及電腦打開此網址，按 **「📷 開鏡頭」** 即可 100% 直接啟用實時 AR 鏡頭！

## 選用：連結 Google Drive 自動存相（Code_PhotoToQRCode.gs）
- 壓縮包內附 `Code_PhotoToQRCode.gs`（已預填 Google Drive 資料夾 `紀文藝社_AR試衣館相片儲存庫` ID）。
- 部署為 Google Apps Script 網頁應用程式後，在網頁的「相片 QR Code」視窗中**連續點擊左上角標題 5 下**即可貼上網址綁定，訪客介面完全隱藏設定。
