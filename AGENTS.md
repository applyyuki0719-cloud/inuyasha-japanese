# AGENTS.md - 《犬夜叉》經典台詞收藏網站開發規範書

## 1. 專案定位與核心原則
本專案為《犬夜叉》（犬夜叉 / いぬやしゃ）主題的靜態經典台詞收藏網頁。
- **核心理念**：極簡清單式閱讀體驗（Minimalist List View），專注於「角色名稱」與「中日文對照台詞」的純粹呈現，以及本地端即時新增／管理台詞的功能。
- **嚴格禁止項目（Anti-Patterns）**：
  - 禁止加入複雜的 3D 翻轉卡片、懸停放大動畫（Hover Scale）或彈出式視窗（Modal）。
  - 禁止引入任何外部前端框架（如 React、Vue、Tailwind CSS）或建置工具（Webpack、Vite），必須保持零依賴的純原生網頁架構。

## 2. 檔案架構規範（單一檔案部署模式）
為方便 GitHub Pages 靜態託管與單檔維護，本專案採用 **Single-File Architecture（單一 HTML 檔案架構）**，所有結構、樣式與邏輯皆封裝於根目錄的 `index.html` 中：
- `<head>` 區塊：包含語系設定（`lang="zh-Hant"`）、防翻譯屬性（`translate="no"`）與內嵌 `<style>` 樣式表。
- `<body>` 區塊：包含頂部標題（`.site-header`）、新增台詞表單區塊（`.add-section`）與台詞清單容器（`.list-section`）。
- `<script>` 區塊：置於 `</body>` 前，負責資料初始化、DOM 動態生成與 `localStorage` 狀態同步。

## 3. 視覺設計系統（Design Tokens）
所有後續新增頁面或修改樣式，必須嚴格遵守以下和風色彩與排版規範：
- **色彩變數規範**：
  - 頁面背景色（和紙米白）：`#F9F7F2`
  - 表單區塊底色（純白）：`#FFFFFF`
  - 主要文字色（墨黑）：`#222222`
  - 次要翻譯文字色（深灰）：`#555555`
  - 主題強調色（火鼠裘紅）：`#B8292F`（僅用於頁首底線、角色標籤底色、新增按鈕底色與輸入框聚焦邊框）
  - 結構分隔線（淡灰）：`#E0DCD3`（用於表單邊框與台詞項目之間的 1px 分隔線）
- **版面與字體規範**：
  - 主容器（`.container`）最大寬度限制為 `720px`，水平置中，確保桌面與手機瀏覽器皆有舒適的閱讀行寬。
  - 字體優先順序：`"Noto Sans TC", "Microsoft JhengHei", "Hiragino Kaku Gothic ProN", sans-serif`，行高（`line-height`）固定為 `1.6`。

## 4. HTML 結構與 CSS 命名契約（Naming Convention）
AI 在修改或擴充介面時，必須沿用以下既有的 DOM ID 與 Class 名稱，不可隨意更名導致腳本失效：
- **表單控制項 ID**：
  - `#quote-form`：新增台詞表單容器
  - `#character-input`：角色名字單行輸入框（`<input type="text">`）
  - `#jp-input`：日文原句多行輸入框（`<textarea>`）
  - `#zh-input`：中文翻譯多行輸入框（`<textarea>`）
- **清單渲染節點**：
  - `#quotes-list`：台詞清單掛載點
  - `.quote-item`：單筆台詞外層容器（`<article>`）
  - `.character-tag`：角色名字徽章（`<span>`）
  - `.btn-delete`：單筆刪除按鈕（`<button>`）
  - `.quote-jp` / `.quote-zh`：日文與中文台詞段落（`<p>`）

## 5. 資料模型與儲存規範（Data Schema & Persistence）
- **LocalStorage 鍵值**：統一使用常數 `STORAGE_KEY = "inuyasha_minimal_quotes_v1"`。
- **單筆台詞物件結構（JSON Schema）**：
  每筆台詞必須符合以下欄位定義，缺一不可：
  ```javascript
  {
    id: "default-1",       // 字串，預設資料為 "default-{編號}"，使用者新增為 "custom-{時間戳記}"
    character: "犬夜叉",    // 字串，角色名稱
    jp: "犬夜叉、おすわり！", // 字串，日文台詞原文
    zh: "犬夜叉，坐下！"    // 字串，繁體中文翻譯
  }
  ```
- **資料載入與操作邏輯**：
  1. **初次載入（`loadQuotes`）**：檢查 `localStorage` 是否已有資料；若無資料或 JSON 解析失敗，則自動寫入內建的 `DEFAULT_QUOTES`（共 18 句初始經典台詞）。
  2. **新增資料（`handleFormSubmit`）**：驗證三個欄位皆非空字串（`.trim()`）後，使用 `quotes.unshift()` 將新台詞插入陣列**最頂端**，同步更新 `localStorage` 並清空輸入框。
  3. **刪除資料（`deleteQuote`）**：依據 `id` 過濾陣列並即時重新渲染畫面與寫入 `localStorage`。

## 6. 安全性與防呆規範（Security & Robustness）
1. **防止 XSS 與特殊符號跑版**：
   - 在渲染清單（`renderQuotes`）時，**嚴禁使用 `innerHTML` 拼接使用者輸入的字串**。
   - 必須使用 `document.createElement` 建立元素，並透過 `.textContent` 寫入角色名稱與台詞內容，確保日文破折號（`――`）或特殊符號安全顯示。
2. **防止瀏覽器自動翻譯干擾**：
   - 根標籤必須保留 `<html lang="zh-Hant" translate="no">`，避免 Chrome 等瀏覽器自動將日文原句翻譯成中文，導致「中日對照」功能失效。

## 7. 後續內容擴充標準作業程序（Expansion SOP）
當需要為本專案擴充新內容時，AI 應遵循以下標準流程：
- **擴充新台詞**：直接於 `DEFAULT_QUOTES` 陣列中依第 5 點之物件格式新增資料，無需修改任何 HTML 或 CSS 結構。
- **衍生其他動漫主題頁面**：複製本專案 `index.html` 作為模板，僅需替換以下三處即可快速生成新主題網站：
  1. 修改 `<title>` 與 `<h1>` 的作品名稱。
  2. 調整第 3 點中的主題強調色（例如《鬼滅之刃》改為水藍色 `#2B7A78`）。
  3. 替換 `STORAGE_KEY` 名稱與 `DEFAULT_QUOTES` 陣列內容。
