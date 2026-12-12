# Harness Note

Harness Note 是以繁體中文撰寫的 Agent Harness 學習網站，說明 Codex、Claude Code 和 OpenCode 的功能、限制與開發工作流程。

## 專案結構

- `content/docs/`：Markdown／MDX 知識內容；網站程式碼不放在此目錄。
- `content/data/sources.json`：官方文件和固定版 release 的來源登錄。
- `src/`：Astro、Starlight 版型、元件和網站樣式。
- `scripts/`：內容、連結、來源和 Mermaid 驗證。
- `IMPLEMENTATION_PLAN.md`：經確認的需求與開發驗收計畫。

## 本機開發

需要 Node.js 24 LTS 和 npm。依專案鎖定的依賴版本安裝後執行：

```bash
npm ci
npm run dev
npm run build
```

正式 build 為靜態輸出，搜尋由 Pagefind 建立索引。請在 build 後確認中文、slash command 和英文術語都能查到。

## 更新知識

1. 編輯 `content/docs/` 中對應的 MDX 頁面。
2. 檢查 frontmatter 的 `updatedAt`、`sources` 和 `support`。
3. 查核官方文件與版本，再調整支援狀態及該列的 `checkedAt`。
4. 執行內容檢查和靜態 build；檢查比較表與交叉連結。
5. 提交 PR，並以本機靜態預覽核對修改後頁面和搜尋。

新工作請先讀取 [AGENTS.md](AGENTS.md) 的寫作、版本查核和設計維護規則。

需要手動確認官方來源可達及頁面回應資訊時，執行 `npm run sources:check`。每週排程會將報告保存為 GitHub Actions artifact；變更只作為人工複查提醒，不會自動改寫文章或支援狀態。

支援資訊的來源以 `content/data/sources.json` 為準。文件沒有充分證據時使用 `unconfirmed`；只有官方資料明確說明不支援時才使用 `unsupported`。查核日和內容更新日分開維護。

## 內容查核

閱讀 [CONTENT_GUIDE.md](CONTENT_GUIDE.md)，了解文章結構、來源追溯、版本差異和排程複查規則。

## GitHub Pages 部署

正式網址為 https://bruce-lcz.github.io/harness-note/。推送到 `main` 後，GitHub Actions 會建置並部署靜態網站；`dev` 供開發使用。首次使用時需在 repository 的 Settings → Pages 將 Source 設為 GitHub Actions。PR 預覽尚未設定，可在本機使用 `npm run build` 和 `npm run preview` 檢查。
