# Harness Note 工作規則

## 內容寫作

- 以繁體中文寫作，保留實際命令、檔名、設定鍵和必要英文術語。
- 直接說明平台、介面、版本、前置條件和可觀察結果。避免空泛開場、重複結論、模板式鼓勵語和未查證的產品宣稱。
- Codex CLI、desktop app、web/cloud，Claude Code local/cloud，以及 OpenCode V1/V2 必須分開描述；不能只因名稱相似就推斷行為相同。
- 官方文件或固定版本 release 才能支持功能敘述。每篇文章的 `sources`、功能頁 `support[].sourceIds`、查核日期與版本須保持一致。
- `supported` 要有可確認的行為和範圍；`unsupported` 必須有明確證據；證據不足時用 `unconfirmed` 並說明缺少什麼。
- 知識文章只放在 `content/docs/`，來源索引只放在 `content/data/sources.json`。避免把產品內容複製進元件。

## 設計與介面

- 採淺色系優先的閱讀介面，尊重已確認的產品方向與 `DESIGN.md`。選定方向前，不實作產品版型或 CSS。
- 設計和驗收使用工作區已安裝的 Impeccable 4.13.8、Vercel Web Design Guidelines 1.1.0、UI/UX Pro Max commit `95b29e8`；不要用泛用 landing page 模板取代文件閱讀需求。
- 驗收需涵蓋鍵盤操作、可見焦點、色彩對比和 320、375、768、1024、1440 px 視窗。

## 驗證與來源維護

- 內容或 schema 修改後執行 `npm run check`；修改來源登錄或需核對連結時執行 `npm run sources:check`。
- `npm run sources:check` 只產生巡檢報告，不自動改寫文章或支援狀態。收到變更提示後先閱讀官方原文，再更新內容與 `checkedAt`。
- 更新 `updatedAt` 代表正文已編修；更新 `checkedAt` 代表該平台功能已重新查核。不要用同一日期欄位代替兩者。
- 每次提交前更新 `package.json` 的 `version`（頁面右上角會自動顯示該版本號），並在 commit message 註明版本號（例如 `feat(v0.1.0): ...` 或 `docs(v0.1.1): ...`）。
- 不要在未取得專案連線與使用者確認前發布外部網站。
