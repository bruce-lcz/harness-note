# Harness Note 實作計畫

查核日期：2026-12-12  
狀態：首版已建置並完成本機設計複核；未來部署目標為 GitHub Pages，尚未連接 repository 或設定發布。
本文件保存需求、架構和驗收條件。知識內容、來源登錄、套件鎖定、schema、導覽、版面、靜態建置與設計文件均已建置完成。完整發布前仍需完成程式碼複製、鍵盤流程、輔助科技驗收，並確認 GitHub repository 與 GitHub Pages 部署設定。

已確認的決策：情境教學以單一主平台完成全流程，其他兩平台提供差異和替代步驟；未來部署目標為 GitHub Pages，PR 預覽方式尚未決定；介面採淺色系並可切換主題；視覺方向選定為 Evidence Dossier，文件頁以平台版本範圍、正文及右側來源證據共同構成閱讀版面。

## 產品目標與讀者

Harness Note 是面向已會寫程式、想系統學習 AI Agent Harness 的繁體中文知識站。讀者可能正要選擇平台、第一次設定專案，或正在處理重構、除錯、長時間任務和交付驗收。網站要說清楚每項功能如何運作、何時使用、如何操作、有哪些限制，以及在 Codex、Claude Code、OpenCode 的差異。

讀者完成學習後，能依任務選擇操作方式，辨認適用的平台版本，並用測試、diff、工作階段紀錄或執行結果驗收工作。網站不需要登入、資料庫、聊天機器人或測驗。

使用繁體中文和穩定英文網址。文章以中文說明，保留指令、檔名、程式碼和必要英文術語。用例須連結官方文件及版本，並說明限制。避免空泛導言、重複結論、未經查證的產品宣稱、杜撰的實測結果和只為裝飾而存在的區塊。

## 資訊架構

首頁提供三種入口：「開始學習」、「依開發情境查找」、「比較平台」。新手由基礎章節開始，熟悉 Harness 的工程師可直接閱讀功能頁或搜尋指令。每頁提供相關概念、情境與平台頁的連結。

| 模組 | 路由 | 內容範圍 |
|---|---|---|
| Harness Fundamentals | `/fundamentals/` | Harness、模型、工具、執行環境與 Agent 迴圈 |
| Harness Commands | `/commands/` | Goal、Plan、Review、New Session、Fork、Resume |
| Context Engineering | `/context/` | Context Window、Token Usage、Compact、Thinking／Reasoning Effort |
| Agent Instructions | `/instructions/` | `AGENTS.md`、`CLAUDE.md`、載入範圍與規則優先序 |
| Agent Skills | `/skills/` | `SKILL.md`、技能發現、觸發和使用邊界 |
| Tools and MCP | `/tools-mcp/` | 內建工具、MCP、Permissions、核准與 sandbox |
| Agent Orchestration | `/orchestration/` | Subagent、委派、隔離、回報與整合 |
| Automation | `/automation/` | 排程、觸發、CI、執行環境與停止條件 |
| Development Workflow | `/workflow/` | 需求、計畫、實作、測試、review 和交接 |
| Best Practices | `/best-practices/` | 權限原則、可驗證輸出、失敗回復與團隊採用 |

路由另外包括首頁 `/`、入門 `/start/`、案例索引 `/scenarios/`、平台比較 `/compare/`，以及平台頁 `/platforms/codex/`、`/platforms/claude-code/`、`/platforms/opencode/`。13 個優先功能各有一篇詳細頁。側欄依入門、知識模組、情境、平台分組；右側目錄連到當頁章節。

### 首批情境教學

每篇以一個平台完成全流程，並以「平台差異」小節列出另外兩平台適用的操作、前提和替代步驟。不能把名稱相似的指令當成行為相同。範例使用可重建的範例專案或唯讀資料；只有實際執行過的步驟才附執行證據，其餘明確標成文件查核，不能暗示已實測。

| 情境與主平台 | 教學順序 | 驗收條件 |
|---|---|---|
| 從零開發網站，Codex | `/plan` 界定頁面與驗收條件，按計畫實作，建置後執行 `/review` | 建置通過，要求的頁面和連結可直接開啟，Review 發現有處置紀錄 |
| 大型程式碼重構，Claude Code | `/plan` 拆分批次，以 `/branch` 比較方案，逐批測試，再執行 `/code-review` | 各批次能追溯，對外行為通過回歸檢查 |
| Debug 與 Troubleshooting，OpenCode | Plan agent 建立假設與重現步驟，Explore 收集證據，Build agent 修正 | 回歸測試修正前能重現錯誤，修正後通過 |
| 長時間任務，Codex | `/goal` 設完成和受阻條件，以 `/status` 查看進度，暫停、恢復並交接 | 能從已保存工作階段恢復，交付完成條件的證據或受阻紀錄 |
| Context 與 Token Usage，Claude Code | `/context` 找出使用來源，保留重要約束，帶焦點使用 `/compact`，獨立任務用 `/clear` | 有壓縮前後紀錄，後續操作仍符合必要約束 |
| 建立 Agent Knowledge Base，OpenCode | 編寫分層 `AGENTS.md`，連結專案文件，用 `/new` 驗證新工作階段載入結果 | 新工作階段能找出適用規範，執行正確驗收命令 |
| Skills 與 MCP 整合，OpenCode | 用 `SKILL.md` 封裝可重複流程，連接唯讀 MCP，檢查權限和失敗狀態 | 可核對 MCP 回應，服務離線或權限拒絕時能辨識原因 |
| Code Review 與品質驗收，Claude Code | 用 `/code-review` 限定 diff，核對發現，執行測試，人工確認交付 | 發現含程式位置、證據及處置，測試輸出可重查 |
| Automation 與持續維運，Codex | 手動試跑唯讀巡檢，設定 app 排程，檢查首次執行結果和停止方式 | 排程有可查結果，失敗狀態可辨識，停用後無後續執行 |

每篇案例包括任務目標、前置條件、操作順序、每步選擇理由、可複製 Prompt、平台差異、失敗處理和驗收標準。長任務 Prompt 必須包含明確完成條件、驗證方式和受阻回報方式。

## 三平台資料查核基準

本表的版本與功能是 2026-12-12 查閱官方文件時的基準，開發內容前須再核對。它記錄已找到的支援證據，不代表所有可能介面都已實測。

| 平台 | 查核基準 | 文件中需特別區分的操作 |
|---|---|---|
| Codex | CLI 0.177.3；官方 Goals 指南以 CLI 0.128.0 為可用起點 | Goal 生命週期，`/plan`、`/review`、`/compact`、`/new`、`/fork`、`/resume`，模型與 Reasoning Effort，app 排程和其執行環境 |
| Claude Code | CLI 2.1.346；`/goal` 在 2.1.139 加入 | `/review` 是 `/code-review` 別名；`/branch` 與 `/fork` 的工作階段行為不同；`/loop` 與 `/schedule` 的執行環境不同 |
| OpenCode | V2.5.1 作為主要案例；另記錄 V1.19.6 | V2 使用 session actions 和 Plan agent；V1 的 CLI 選項與 GitHub 工作流程需明確標版本。內建 Goal 對應操作查核完成前列「尚未確認」。V2.4.0 已在官方 changelog 記錄 `/automation`，案例不可把 OpenCode 寫成沒有內建排程 |

支援狀態限定為「已支援」、「未支援」、「尚未確認」。只有明確文件或對應版本實測能支持「未支援」。文件未說明、依賴方案或執行環境尚未核實時，使用「尚未確認」並註明待查內容。Thinking 說明模型支援和 effort／variant 選項。Permissions 說明作用範圍和核准。Automation 說明是否需本機或雲端環境。指令名稱相同時分別描述語意、限制和生命週期。

主要官方查核來源：

- [Codex CLI 發行紀錄](https://github.com/openai/codex/releases/tag/rust-v0.177.3)、[CLI 指令](https://learn.chatgpt.com/docs/developer-commands?surface=cli)、[AGENTS.md 指引](https://learn.chatgpt.com/docs/agent-configuration/agents-md)、[Skills](https://learn.chatgpt.com/docs/build-skills)、[Goals 指南](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex)、[排程任務](https://learn.chatgpt.com/docs/automations?surface=app)
- [Claude Code 發行紀錄](https://code.claude.com/docs/en/changelog)、[Commands](https://code.claude.com/docs/en/commands)、[Scheduled Tasks](https://code.claude.com/docs/en/scheduled-tasks)、[Cloud Scheduled Tasks](https://code.claude.com/docs/en/routines)
- [OpenCode V2.5.1 發行紀錄](https://github.com/anomalyco/opencode/releases/tag/v2.5.1)、[OpenCode V1.19.6 發行紀錄](https://github.com/anomalyco/opencode/releases/tag/v1.19.6)、[Agents](https://opencode.ai/docs/agents/)、[TUI](https://opencode.ai/docs/cli/tui/)、[V1 CLI](https://opencode.ai/v1/docs/cli/)
- [MCP Specification](https://modelcontextprotocol.io/specification/2026-07-28)

## Content Schema 與維護

知識文章與網站程式碼分開存放於 `content/docs/` 和 `src/`。使用 Astro Content Layer `glob()` 從 `content/docs/` 載入 Markdown 和 MDX，並以 Starlight `docsSchema()` 擴充 Zod schema。內容維護者可在 Markdown 中編輯正文，不需更動網站元件。平台比較頁從功能文章的結構化支援資料產生，避免另外維護一份矛盾的表格。

| 類別 | Frontmatter／資料欄位 |
|---|---|
| 共用頁面 | `kind`、`title`、`description`、`updatedAt`、`related`、`draft`；模組頁增加 `module`；別名用 `aliases` |
| 功能與指令 | `support[]` 項目含 `platform`、`surface`、`status`、`checkedVersion`、`checkedAt`、`sourceIds`；視需要加 `syntax`、`introducedIn`、`conditions`、`alternative`、`verifiedOn` |
| 情境教學 | `primaryPlatform`、`primaryVersion`、`features`、`sources`；正文按目標、前置條件、步驟、理由、Prompt、差異、失敗處理和驗收排列 |
| 官方來源 | `id`、`title`、`url`、`sourceType`、`checkedAt`；來源優先連到官方文件章節或固定版本發行紀錄 |

每個功能頁遵循使用者指定的 11 個部分，Definition、Purpose、Mechanism、Usage、When to Use、When Not to Use、Examples、Comparison、Limitations、Platform Support、References。正文顯示繁中章節名，官方來源與支援表以頁面資料產生，避免人工重複貼錄。日期使用 ISO 格式保存，頁面以繁中格式顯示。內容修改日和來源查核日分別呈現。

CI 的內容驗證檢查 schema、11 個章節、來源 ID、跨頁 slug 與錨點、三平台狀態、支援紀錄中的版本和查核日、草稿排除條件。每週自動檢查官方連結及 release 頁面是否變動，只產生供維護者檢視的報告，不自動改寫知識內容。Goal、Permissions、MCP、Automation 超過 30 天未查核，以及其他功能超過 90 天未查核時，標示「待複查」並保留查核紀錄。來源內容變動時，維護者逐項重查後以 PR 更新文章。

## 技術選型與部署

- **網站：** 依 2026-12-12 npm 發行資訊鎖定 Astro 7.5.1、Starlight 0.43.3、Pagefind 1.6.0、Node.js 24 LTS 及 npm lockfile，使用 Markdown 和 MDX。Astro Content Layer 採官方 `glob()` loader 載入網站目錄以外的內容。以 `content/` 維護知識，以 `src/` 維護版型、導覽和元件。
- **搜尋：** 使用 Starlight Pagefind 搜尋介面；建置索引時確認 extended binary 可供中日韓分詞，文件頁使用 `lang="zh-TW"`。建置索引並在預覽實際查詢「權限」及 `Compact`，均取得相關頁面與段落。Pagefind 來源：[多語言搜尋](https://pagefind.app/docs/multilingual/)、[安裝與建置](https://pagefind.app/docs/installation/)。
- **程式碼與圖表：** 使用 Starlight Expressive Code 的語法標色和複製控制。文章以 Mermaid code fence 撰寫，透過依需求載入的共用元件呈現。圖表依站點淺／深主題更新顏色，加入 Mermaid accessible label、保留可複製原始碼，並提供相鄰文字步驟。圖表在 PR 預覽瀏覽器檢查渲染；若圖表載入失敗，原始碼及步驟仍可閱讀。
- **部署：** 未來使用 GitHub Pages。GitHub Actions 已提供建置檢查；發布工作流程、網址與 PR 預覽方式尚未設定。確定 repository 後須依網址設定 Astro `site` 和 `base`，修正及驗證子路徑連結、資源和搜尋，並規劃回復方式。

網站以小型文件範例在開發第一階段確認 Starlight、外部內容目錄、繁中 Pagefind 和 MDX 圖表整合。Pagefind `npx` 目前使用 extended binary，且中文索引需要 `lang="zh-TW"`；仍以實際建置索引驗證指定查詢。若某項整合不符合上述條件，沿用已指定工具及靜態架構，採官方支援的建置步驟修正，並加入相同驗收案例。

## 頁面設計規格

三頁皆依 Impeccable **Read** 模式。使用者已選定 **Evidence Dossier**：淡紙色外框、白色正文、石墨文字、證據藍、少量鏽色標記；文件頁以左側知識分類、中間正文和右側目錄／來源證據呈現。方向決定記錄在 `.impeccable/surfaces/src-pages-index-astro.md`，使用者選取的程式草圖留在 `.impeccable/mocks/decision/evidence-dossier.html`。完成檢視後產生 `DESIGN.md` 和 sidecar，記錄實作中的 token。UI/UX Pro Max 的查詢結果用於版面和可用性判斷，不直接套用不符合文件閱讀任務的 landing page 區塊或配色。三個指定技能如下：

- [Impeccable 4.13.8](https://github.com/pbakaus/impeccable)，已驗證 Windows 啟動程式。
- [Vercel Web Design Guidelines 1.1.0](https://github.com/vercel-labs/agent-skills)，使用已安裝版本的本機準則。
- [UI/UX Pro Max `95b29e8`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/commit/95b29e8302d486bb41278b3e0d3602637d7e059a)，使用已更新並驗證的本機搜尋功能。

**淺色系是預設，首次造訪顯示淺色，可切換深色或跟隨系統。** 正文和元件採 Evidence Dossier 色彩、細分隔線和記錄式來源標示。一般文字對比依 WCAG AA 至少 4.5:1；正文使用系統繁中字型、17px 左右、行高約 1.8，寬度約 65–72ch。等寬字只用於程式碼和資料。頁首固定元素不得遮住鍵盤焦點。主導覽明列內容 slug；新增外部知識頁時同步更新 `astro.config.mjs`。

| 頁面 | 首頁可視區內容與閱讀順序 |
|---|---|
| 首頁 `/` | 站名、一句用途說明、「開始學習」入口、情境索引與平台比較入口。使用文字導覽清單，開場直接展示知識用途和可讀章節。 |
| 知識頁 | 左側分類和章節導覽、中間文章、右側章節目錄。手機將章節導覽收進選單，目錄移到文章前。標題區顯示更新日，文末顯示參考來源及查核日。 |
| 平台比較 `/compare/` | 顯示查核日期和版本範圍，以功能列和平台欄顯示指令、狀態、條件和功能頁連結。必要時把 OpenCode V1／V2 分開。窄螢幕用有標籤的表格捲動區，保留鍵盤操作。 |

控制裝飾卡片、陰影、動畫、漸層、圖示和徽章的數量。色彩用來區分連結、選取、程式碼和支援狀態，狀態文字不得只靠顏色表達。行動裝置點擊區至少 44 px。所有互動有明確焦點及鍵盤操作。頁面以 320、375、768、1024、1440 px 實測；尊重 `prefers-reduced-motion`。Vercel 指南審查採用本機已固定版本規則，WCAG 2.2 AA 作為無障礙驗收基準。

## 開發階段與驗收條件

| 階段 | 交付 | 驗收 |
|---|---|---|
| 0．確認計畫與版面方向 | 計畫、情境教學平台分工、GitHub Pages 為未來部署目標，Evidence Dossier 方向已確認。 | 方向契約含六個區塊、選取表單、Seed 引用和淺色預設，已保存並回讀；首版完成後產生 `DESIGN.md` 和 `.impeccable/design.json`。 |
| 1．技術與內容樣本 | Astro／Starlight 骨架、`content/docs/` 外部載入、`src/` 元件與樣式、內容頁、比較表、Pagefind、程式碼複製和 Mermaid。 | `npm run build` 成功；外部內容載入及 frontmatter schema 生效。Pagefind 索引產生，預覽中英文 `Compact` 與繁中「權限」查詢均找到相關文章和段落。Mermaid 圖表以預覽截圖確認渲染。 |
| 2．導覽與三種版面 | 首頁、知識頁、情境索引、平台頁和比較頁，含響應式側欄、頁內目錄與主題切換。 | 320、375、768、1024、1440 px 截圖涵蓋各版面；手機使用行動目錄，640–1151px 右側情境欄排在文章後，1440px 保持三欄。已確認手機選單、主題切換和比較表橫向捲動。程式碼複製、完整鍵盤路徑及輔助科技驗收仍列為發布前檢查。 |
| 3．知識內容與平台查核 | 10 個模組導讀、13 篇功能頁、9 篇情境文章、3 個平台頁與資料產生的比較表。 | 共 42 篇內容、13 篇功能頁、52 筆支援紀錄、9 篇情境、43 筆來源通過內容驗證。Schema 檢查 11 節、來源 ID、跨頁連結與支援資料欄位；案例未執行的步驟明確標示為文件查核。 |
| 4．自動檢查與預覽 | PR 建置流程、連結和內容驗證、版本查核報告；PR 預覽方式待確認。 | GitHub Actions 建置工作流程、來源巡檢、內容驗證及靜態建置已加入；本機預覽已檢查搜尋、主題、選單、表格捲動與圖表。PR 預覽尚未設定。 |
| 5．正式發布與維護交接 | 正式部署、復原步驟、文章撰寫及查核說明。 | 正式網域可從首頁及深層連結進入，404 和搜尋正確。完成一次部署復原演練和一次來源變動 PR 流程。維護者能只改 Markdown 更新內容、比較表和來源日期。 |

型別、schema、連結、建置及跨瀏覽器檢查在實作階段執行。自動瀏覽器驗收以 Chromium 為主，再用 Firefox 及 WebKit 抽查主要路徑。人工驗收鍵盤導覽、焦點可見性、螢幕閱讀器標籤和窄螢幕閱讀。測試工作量依階段執行，不把單一成功的建置結果當成完整網站驗收。

## 開發前提

GitHub repository 為 `bruce-lcz/harness-note`，GitHub Pages 網址規劃為 `https://brucelcz.com/harness-note/`。Astro 已設定 `site` 與 `base`，並處理根路徑的內部連結；仍須確認 GitHub Pages 設定與實際部署。部署服務、GitHub repository 和正式網域確認前，不發布外部網站。Astro、Starlight 與設計 Skill 的版本依本次官方查核基準鎖定，若開發時需要更新，先確認相容性並記錄原因。

## 實作進度

- 已建立 42 篇 Markdown／MDX 知識頁與 43 筆官方來源索引，並補入 Codex 的 Skills 與 `AGENTS.md` 官方指南。
- 已鎖定 Astro 7.5.1、Starlight 0.43.3、Pagefind 1.6.0 與 Node 24.14.0，產生 npm lockfile。
- 已新增 repo 根目錄 `AGENTS.md`，記錄繁中寫作、平台／版本區分、來源查核、設計 Skill 使用和驗收規則。
- 已新增靜態輸出、繁體中文 locale、外部內容 `glob()` loader、Starlight docs schema 擴充及內容驗證腳本。`npm run build` 通過；Astro 檢查 12 個檔案，0 errors／warnings／hints。內容檢查涵蓋 42 篇頁面、13 篇功能頁、52 筆平台支援資料、9 篇情境和 43 筆來源，以及內部連結、heading anchor、引用 ID 和支援資料的來源覆蓋。情境 metadata 明列主平台操作版本或查核基準。
- 已加入每週唯讀官方來源巡檢與報告 artifact；首次檢查 43 個登錄來源都回應 HTTP 200，第二次以條件式請求確認未變更。GitHub release 頁以官方 Release API 檢查，優先比較 Last-Modified（再比較 ETag），避免動態 HTML ETag 造成誤報；巡檢不自動變更文章或支援狀態。
- 環境盤點：目前 Codex CLI 為 0.117.0，Claude Code 和 OpenCode 未安裝；低於／缺少本計畫所引用的版本基準，因此目前不宣稱情境命令已在目標版本實際執行。
- 視覺方向已採用 Evidence Dossier。新增 `PageTitle`、`PageSidebar`、`ThemeSelect`、平台支援、來源、比較表、Mermaid 動態渲染元件與全域樣式；1440px 採三欄，640–1151px 的目錄／來源欄排在文章後，低於 640px 使用手機目錄與文末來源。
- Mermaid 使用 `mermaid@12.4.1`，頁面只在找到 Mermaid block 時動態載入圖表套件；原始碼保留於可展開區塊。
- 完整 `npm run build` 通過：Astro 12 個檔案 0 errors／warnings／hints，內容檢查 42 頁／13 功能／52 支援／9 情境／43 來源，產出 43 個頁面及 Pagefind 索引。預覽查詢「權限」和 `Compact` 均取得結果；Mermaid 圖表完成渲染檢查。Vite 仍提示 Mermaid 動態 chunk 大於 500 kB；非圖表頁不載入該套件。
- Starlight 自動側欄產生器對外部內容 loader 無法依路徑建立分組，故改為 `astro.config.mjs` 明列 slug，並已在內容維護指南說明新增文章時同步更新導覽。
- 已用 320、375、768、1024、1440 px 截圖檢查首頁、功能頁、流程頁、Goal 頁和比較頁；另在手機版操作搜尋、導覽、主題切換和比較表水平捲動。Impeccable finish review 最終 disposition 為 `ship`；已依複核調整比較表提示、平板右欄和狀態色。Code copy、完整鍵盤流程和輔助科技仍待發布前人工驗收。
- 已加入 GitHub Actions pull request 建置檢查；GitHub Pages 部署及 PR 預覽尚未設定。
- npm audit 回報 Astro/SVGO 相依樹內 6 個 moderate 項目；目前可用的自動修復建議會把 Astro 降到與 Starlight peer range 不相容的版本，故不套用該降版。上線前需在修正版釋出後再查核。
