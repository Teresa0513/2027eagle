# 2027 Eagle Premium Travel Experience — Phase 2

此資料夾是由正式網站資料建立的 Phase 2 隔離分支 `phase2/premium-experience`。原始資料夾與正式網站保持不變；本分支供檢視與審查，不會修改 `main` 或自行部署網站。

## 專案結構

- `index.html`：旅遊頁面與原有三日行程內容
- `css/style.css`：由原始 HTML 樣式拆出的 CSS 與 Phase 2 RWD 樣式
- `js/main.js`、`js/map.js`：原有互動與地圖程式
- `js/premium.js`：字級、分享、列印與封面視差效果
- `images/`、`assets/images/`、`logo.png`：原始影像與原 HTML 內嵌照片拆出的影像

## 本機預覽

以任一本機靜態檔案伺服器從此目錄提供 `index.html`。網站依賴 MapLibre、Google Fonts、OpenFreeMap 地圖磚與 Google Maps 導航等外部服務。

## 驗收界線

已用 Node.js 語法檢查 JavaScript、驗證頁面內的本機資源引用；原始圖片雜湊與 16 個行程時間／景點項目均保持不變。本次執行環境的瀏覽器政策禁止開啟本機預覽網址，因此沒有宣稱完成瀏覽器畫面驗收。正式網站發布前仍需在允許本機預覽的瀏覽器中完成桌面、手機尺寸、鍵盤與大字模式驗收。
