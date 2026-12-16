# 內容維護指南

## 編輯規則

- 以繁體中文說明，保留實際 command、檔名、config key 和必要英文術語。
- 寫清楚前提、執行方式、實際行為與限制。避免為段落加空泛摘要或未查證的比較結論。
- 不把相同名稱視為相同行為。標示平台操作介面、版本和必要條件。
- 引用官方文件和固定版本 release。每條支援紀錄包含查核日期與來源 ID。
- 「尚未確認」代表目前找到的證據不足，並不等同「未支援」。

## Feature 頁面結構

每篇功能或指令文章都需具備以下 11 節，標題中包含繁中及英文對照：

1. 定義（Definition）
2. 目的（Purpose）
3. 運作機制（Mechanism）
4. 操作方式（How to Use）
5. 適用時機（When to Use）
6. 不適合時機（When Not to Use）
7. 案例（Examples）
8. 比較（Comparison）
9. 限制與風險（Limitations）
10. 平台支援（Platform Support）
11. 參考來源（References）

MDX frontmatter 的 `support` 提供平台比較資料，`sources` 使用 `sources.json` 中已登錄的 ID。正文以 `PlatformSupport` 和 `SourceList` 元件呈現資料，避免重複手工維護版本表。

## Frontmatter 欄位

共用欄位：

```yaml
title: 頁面標題
description: 一句說清頁面能回答什麼
kind: module # module | concept | feature | scenario | guide | platform | comparison
updatedAt: 'YYYY-MM-DD'
summary:
  - 具體、有依據的本頁重點一
  - 具體、有依據的本頁重點二
tags: [核心架構, 指令與模式]
related: [content/slug]
sources: [source-id]
```

情境文章需加 `primaryPlatform`、`primaryVersion` 和 `features`。功能文章需加 `module` 及 `support`：

```yaml
support:
  - platform: codex # codex | claude-code | opencode-v2 | opencode-v1
    surface: CLI
    status: supported # supported | unsupported | unconfirmed
    checkedVersion: 'CLI 0.177.3'
    checkedAt: '2026-12-12'
    sourceIds: [codex-cli-commands]
    details: 目前文件可確認的功能行為。
```

若支援狀態是 `unsupported`，來源必須明確說明目標版本或介面不提供該功能。`unconfirmed` 項目要註明尚缺的證據或替代方式。

## 術語與用字一致性

- 區分「操作方式（How to Use）」與「Token 消耗量（Token Usage）／Context 佔用量（Context Usage）」，不在功能操作章節使用易與用量混淆的 `Usage` 標題。
- 區分「Git branch」與「對話分支（Conversation branch）」。
- 統一使用「操作介面／介面（CLI、TUI、IDE、桌面 App、Web）」取代直譯的「表面」。
- 除站名 `Harness Note` 與 `fundamentals.mdx` 定義段外，正文避免重複堆疊 `Harness`，改用「平台」、「系統」、「執行層」或「工具」。
- 遵守台灣繁體中文慣用語，避免大陸用語與直譯英文腔：使用「本機／設定／資料／用戶端／快速鍵／結束碼／追查／根本原因／依需求／Context（或對話脈絡）／紀錄（名詞）／發布」等詞彙，避免「本地／配置／數據／客戶端／快捷鍵／退出碼／排查／根因／按需／上下文／發佈／跑通／跑穩／無人值守／回滾／端到端」。

## 官方來源登錄

在 `content/data/sources.json` 新增唯一 `id`，並填入 `title`、官方 `url`、`sourceType`、`checkedAt`，平台專屬項目也填 `platform` 和 `checkedVersion`。優先使用：

1. 官方現行使用手冊或 API reference。
2. 能固定到版本的 release notes。
3. 官方標準文件。

搜尋結果摘要只用來找到原文，不作為頁面依據。連結若重新導向或失效，追蹤官方新位置並更新來源資訊。

## 導覽維護

知識檔案放在 `content/docs/`，Starlight 的自動側欄產生器只依 `src/content/docs/` 的實體路徑整理頁面，無法從目前的外部 `glob()` loader 正確推導分類。因此新增、改名或移除頁面時，也要在 `astro.config.mjs` 的 `sidebar` 導覽同步新增或更新 `slug`。以 `npm run build` 確認連結實際出現在側欄。

## 版本與查核週期

- 在頁首顯示內容更新日；每條平台支援資料另存查核日。
- Goal、Permissions、MCP、Automation 每 30 日檢查；其他功能每 90 日檢查。
- 使用 `npm run sources:check` 檢查官方連結狀態和伺服器提供的 Last-Modified／ETag；有 Last-Modified 時優先用它比對，否則比較 ETag。來源標示變更或無穩定標頭時，重新閱讀官方內容再更新文章。巡檢工具只產生報告，不變更內容。
- 版本新增或移除功能時，不改寫舊版本行為成「目前行為」；更新支援表、功能差異和 release 來源。
- 官方文件和 release notes 可能更新；出現來源變更時建立人工審查 PR，不自動改寫文章。

## 情境文章驗收

每篇至少包括任務目標、前置條件、操作順序、每步的選擇原因、可複製 Prompt、另外兩個平台的差異、失敗處理和驗收標準。案例需使用其主平台的真實命令或明確標成自訂操作。不要宣稱在未執行的環境測過。
