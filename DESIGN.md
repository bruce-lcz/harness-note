---
name: Harness Note
description: Evidence-led Traditional Chinese documentation for Agent Harness workflows.
colors:
  paper: "#F6F5F0"
  article: "#FFFFFF"
  graphite: "#26313A"
  evidence-blue: "#3D647C"
  status-rust: "#A94E3C"
  status-amber: "#7C4A13"
  dark-paper: "#17212A"
  dark-article: "#1D2931"
  dark-text: "#EEF2F3"
  dark-evidence-blue: "#8AB7CE"
  dark-status-rust: "#E39A8E"
  dark-status-amber: "#E5B273"
typography:
  display:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.375rem)"
    lineHeight: 1.3
  body:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, system-ui, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.8
  label-mono:
    fontFamily: "Cascadia Code, SFMono-Regular, Consolas, Liberation Mono, monospace"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.045em"
rounded:
  none: "0"
spacing:
  nav-height: "4.25rem"
  left-rail-width: "17rem"
  content-width: "50rem"
  context-inner-width: "18rem"
  menu-button-size: "2.75rem"
---

# Design System: Harness Note

## Overview

**Creative North Star: "Evidence Dossier"**

Harness Note 把每項功能呈現為可追溯的紀錄：平台、版本、支援狀態、來源與查核日期緊貼它們所限定的說明。三欄閱讀框架將知識導覽、中央文章與情境目錄／來源證據分開；窄版面優先保留文章閱讀路徑。

紙色頁面底與白色文章面形成輕柔分層。細線、緊湊的等寬字記錄標籤與克制的色彩標出範圍和來源；一般正文保留寬鬆行距。淺色為預設，深色主題沿用相同角色關係；介面不使用卡片網格或裝飾漸層。

**Key Characteristics:**
- 以證據和版本範圍帶領閱讀。
- 導覽、正文和情境資料分層呈現。
- 淺色預設，深色主題依角色換色。

**The Adjacent Evidence Rule.** 平台、版本、狀態與來源應貼近其限定的說明，讓讀者能在同一閱讀脈絡中辨認依據。

## Colors

暖紙色頁面底襯托白色文章；石墨承載正文，證據藍標出導覽和來源連結，rust 與琥珀色只標記支援狀態。

### Primary
- **Evidence Blue** (#3D647C)：淺色主題的連結、選取導覽與一般支援狀態；深色主題對應淺藍 #8AB7CE。
- **Unsupported Rust** (#A94E3C)：只標示明確未支援狀態；深色主題使用 #E39A8E。
- **Unconfirmed Amber** (#7C4A13)：標示尚未確認狀態；深色主題使用 #E5B273。

### Neutral
- **Paper** (#F6F5F0)：淺色主題頁面、導覽和側欄底色；深色頁面底為 #17212A。
- **Article White** (#FFFFFF)：淺色主題中央文章底色；深色文章面為 #1D2931。
- **Graphite** (#26313A)：淺色主題正文；深色文字為 #EEF2F3。
- 細分隔線使用 #D4D7D2，次要文字使用 #44535C，行內程式碼使用 #ECEBE5；深色分隔線為 #40515B。

**The Evidence Blue Rule.** 以證據藍呈現連結與一般支援狀態；rust 和琥珀色分別留給未支援與尚未確認。

## Typography

**Display / Body / Label-Mono Fonts:** Noto Sans TC, PingFang TC, Microsoft JhengHei, system-ui, sans-serif；識別碼與程式碼使用 Cascadia Code, SFMono-Regular, Consolas, Liberation Mono, monospace。字型採本機字體堆疊，依裝置可用字體回退。

### Hierarchy
- **Display** (clamp(1.875rem, 3vw, 2.375rem)，1.3 行高)：文章標題。
- **Body** (1.0625rem，1.8 行高)：正文閱讀；行寬限制在 44rem。文章 H2 為 1.625rem，H3 為 1.25rem。
- **Label** (600，0.8125rem/1.5)：文章種類；紀錄識別碼採用等寬字。
- 範圍、日期及側欄輔助資料使用 0.75–0.9rem；未由自訂 CSS 指定的 Starlight 標題尺寸沿用其元件樣式。

## Layout

介面沿用 Starlight 文件框架：上方導覽高 4.25rem（68px），知識側欄寬 17rem（272px），中央欄寬度上限 50rem（800px），正文上限 44rem；比較表可使用完整中央欄。右側情境／來源欄內層上限為 18rem（288px）。主要內容區垂直留白為 1.7rem，標題區與正文之間採較緊湊的內距。`max-width: 49.99rem` 時水平頁面留白為 1rem。

在 `min-width: 72rem`（1152px）時，導覽、文章和情境／來源欄並列。`40rem` 至 `71.99rem`（640–1151px）時，右欄改排在文章之後；知識導覽在 `min-width: 50rem`（800px）仍固定顯示，較窄時由 Starlight 收入選單。低於 `40rem`（640px）時隱藏右欄，但文章標題下的原生 mobile TOC 仍顯示，文末 `References` 清單也保留。mobile TOC 在 `72rem` 以下顯示。平台比較表保留 66rem 最小寬度並在容器內水平捲動；捲動提示始終可見，且透過 `aria-describedby` 指向提示文字。

## Elevation & Depth

文章、支援紀錄和來源清單以紙色／白色底層及細分隔線建立平面層次，不使用裝飾性陰影。Starlight 的前後頁導覽、行動目錄展開層及選單控制沿用框架的 `--sl-shadow-md`；自訂選單按鈕則明確關閉陰影。

**Shadow Vocabulary:** `var(--sl-shadow-md)` — Starlight 的前後頁導覽和展開式行動控制。

## Shapes

自訂的選單按鈕、側欄導覽連結與狀態標籤採方正輪廓（0 圓角）；支援狀態標籤以 1px 描邊和緊湊內距呈現。表格和紀錄靠細線分隔，不使用裁切或裝飾外框。全域鍵盤焦點以 3px 可見外框、外移 3px 標明；比較表捲動區也提供獨立的 3px 焦點外框。

## Components

- **Masthead and Theme Control.** Starlight masthead 使用 4.25rem 高度。主題控制以可見「顯示」文字和具 `aria-label` 的原生選單呈現，可選淺色、深色或跟隨系統；選單最小高度 2.5rem、1px 邊線和 `.35rem .55rem` 內距。
- **Knowledge Navigation.** 左側導覽寬 17rem；目前頁面以淡藍底 `#E7ECEA`、深證據藍和粗體標示。導覽列最小高度 2.5rem，觸控裝置為 2.75rem；分類與文章使用不同字級和字重。Starlight 在 50rem 以下改用原生選單控制。
- **Record Heading and Mobile TOC.** 文章開頭將種類與內容識別碼放在等寬小標籤列，接續標題、摘要、平台／版本範圍和更新／查核日期。範圍區以淡藍底承載。72rem 以下由 Starlight 原生 `details`／`summary` disclosure 提供行動目錄，`nav` 以 `aria-labelledby` 關聯其摘要標籤。
- **Context Sidebar.** 右欄使用具 `aria-label` 的側欄，列出頁面目錄、支援範圍和來源證據；各區塊以 `aria-labelledby` 關聯標題。桌面版在文章旁，640–1151px 排在文章後方，低於 640px 隱藏。
- **Support Records.** 每筆紀錄由平台、可見狀態文字、介面、版本、查核日期、說明和來源連結組成。狀態標籤是 1px 描邊文字；支援、未支援、尚未確認分別使用證據藍、rust、琥珀色。
- **Platform Comparison.** 比較表以具名稱的捲動區域承載，可用鍵盤聚焦；常駐的捲動提示透過 `aria-describedby` 與區域關聯，表格另有隱藏 caption 和欄／列標頭語意。捲動容器聚焦時顯示 3px 外框。
- **Official Source List.** 來源以具名稱的原生清單排列，連結下方列出平台、來源類型、查核日期與版本，不加卡片底色。此清單位於文章內容中，窄螢幕隱藏情境側欄後仍可讀取。

## Do's and Don'ts

### Do:
- **Do** 在限定主張旁放置平台、版本、支援狀態和來源資料。
- **Do** 淺色頁面以紙色 `#F6F5F0` 為外層、白色 `#FFFFFF` 為文章底，並以石墨 `#26313A` 呈現文字。
- **Do** 僅以 `#A94E3C` 和 `#7C4A13` 標記未支援和尚未確認；保留 3px 可見焦點外框。
- **Do** 以既有細分隔線整理紀錄，保留比較表水平捲動區和常駐提示。

### Don't:
- **Don't** 加入可互換的功能卡片網格、裝飾漸層或資料區的柔和陰影。
- **Don't** 把每筆紀錄或來源做成填色面板；一般正文保持平靜且寬鬆。
- **Don't** 把平台、版本、狀態或查核日期從其限定的主張旁移開。
