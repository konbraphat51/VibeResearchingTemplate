/** Interface text of the viewer in English (default) and Japanese. */

/** English messages; the Japanese table must have the same keys. */
const en = {
  app: {
    title: "Research Document Viewer",
  },
  header: {
    searchPlaceholder: "Search all documents ( / )",
    toggleSidebar: "Show or hide the file tree",
    toggleOutline: "Show or hide the outline",
    uiLanguage: "Interface language",
    theme: "Theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    home: "Home",
  },
  sidebar: {
    filterPlaceholder: "Filter by file name or path",
    collapseAll: "Collapse all",
    documentCount: "{count} documents",
    noMatch: "No documents match.",
    loadError: "Could not load the document list: {message}",
  },
  home: {
    intro: "Pick a document in the tree on the left, or search every document from the box above.",
    keyDocuments: "Key documents",
    recentlyUpdated: "Recently updated",
    noKeyDocuments: "None of the key documents exist yet.",
  },
  document: {
    loading: "Loading…",
    notFound: "Document not found: {path}",
    loadError: "Could not load the document: {message}",
    updated: "Updated {time}",
    copyPath: "Copy path",
    copied: "Copied",
    openRaw: "Open raw text",
    reloaded: "The file changed on disk and was reloaded.",
    frontMatter: "Front matter",
    frontMatterError: "Front matter could not be parsed: {message}",
    copyCode: "Copy",
    mermaidError: "Diagram could not be drawn",
  },
  pins: {
    title: "Pinned",
    pin: "Pin",
    pinned: "Pinned",
    toggle: "Pin or unpin this document",
    unpin: "Unpin",
  },
  volume: {
    label: "RQ volumes",
    previous: "Previous volume",
    next: "Next volume",
    keys: "← → keys switch volumes",
  },
  outline: {
    title: "Outline",
    filterPlaceholder: "Filter headings",
    empty: "No headings.",
  },
  search: {
    title: "Search",
    hint: "Lines containing every word are listed. Separate words with spaces; quote a phrase.",
    summary: "{lines} matching lines in {files} documents",
    truncated: "Only the first {count} matches are shown; refine the query.",
    noMatch: "No matches.",
    searching: "Searching…",
  },
  language: {
    en: "English",
    ja: "日本語",
  },
};

/** Message schema used for type checking. */
export type MessageSchema = typeof en;

const ja: MessageSchema = {
  app: {
    title: "研究ドキュメントビューワー",
  },
  header: {
    searchPlaceholder: "全ドキュメントを検索 ( / )",
    toggleSidebar: "ファイルツリーの表示切替",
    toggleOutline: "目次の表示切替",
    uiLanguage: "表示言語",
    theme: "テーマ",
    themeSystem: "システム",
    themeLight: "ライト",
    themeDark: "ダーク",
    home: "ホーム",
  },
  sidebar: {
    filterPlaceholder: "ファイル名・パスで絞り込み",
    collapseAll: "すべて折りたたむ",
    documentCount: "{count} 件のドキュメント",
    noMatch: "一致するドキュメントはありません。",
    loadError: "ドキュメント一覧を読み込めませんでした: {message}",
  },
  home: {
    intro: "左のツリーからドキュメントを選ぶか、上の検索欄で全ドキュメントを検索してください。",
    keyDocuments: "主要ドキュメント",
    recentlyUpdated: "最近の更新",
    noKeyDocuments: "主要ドキュメントはまだありません。",
  },
  document: {
    loading: "読み込み中…",
    notFound: "ドキュメントが見つかりません: {path}",
    loadError: "ドキュメントを読み込めませんでした: {message}",
    updated: "更新: {time}",
    copyPath: "パスをコピー",
    copied: "コピーしました",
    openRaw: "テキストを開く",
    reloaded: "ファイルが更新されたため再読み込みしました。",
    frontMatter: "フロントマター",
    frontMatterError: "フロントマターを解析できませんでした: {message}",
    copyCode: "コピー",
    mermaidError: "図を描画できませんでした",
  },
  pins: {
    title: "ピン留め",
    pin: "ピン留め",
    pinned: "ピン留め中",
    toggle: "このドキュメントをピン留め／解除",
    unpin: "ピンを外す",
  },
  volume: {
    label: "RQ 分冊",
    previous: "前の分冊",
    next: "次の分冊",
    keys: "← → キーで分冊を切り替え",
  },
  outline: {
    title: "目次",
    filterPlaceholder: "見出しを絞り込み",
    empty: "見出しはありません。",
  },
  search: {
    title: "検索",
    hint: "すべての語を含む行を表示します。語は空白で区切り、語句は引用符で囲みます。",
    summary: "{files} 件のドキュメントで {lines} 行が一致",
    truncated: "最初の {count} 件のみ表示しています。検索語を絞ってください。",
    noMatch: "一致はありません。",
    searching: "検索中…",
  },
  language: {
    en: "English",
    ja: "日本語",
  },
};

/** Messages per interface locale. */
export const messages = { en, ja };
