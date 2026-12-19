# 研究ドキュメントビューワー

英語版（主）: [README.md](README.md)

このリポジトリの Markdown 文書（研究ノート、テンプレート、Docs、エージェントとスキルの定義）を読むためのローカルな Web GUI です。自分のマシン（`127.0.0.1`）だけで動き、作業ツリーのファイルを直接読みます。

## 機能

- **ファイルツリー**: git が無視しない Markdown ファイル（追跡済みと新規）をすべて表示し、名前やパスで絞り込めます。ドットフォルダ（`.claude`）は最後、各フォルダでは `README` が先頭です。
- **英語・日本語の対**: `X.md` と `X.ja.md` は 1 項目（`EN/JA` 表示）にまとめます。ツリーからは好みの言語を開き、文書上部の切替で言語を変えると同じ節に留まります。
- **表示**は GitHub に近い形です。表、タスクリスト、構文強調とコピーボタンつきのコード、Mermaid 図（クリックで原寸表示と切替）、YAML フロントマターの表、相対パスの画像。
- **文書間のリンク**は見出しアンカー（`Templates/README.md#labels`）を含めビューワー内で開きます。フォルダへのリンクはその README を、その他のファイルへのリンクは新しいタブで生のファイルを開きます。
- **目次**: 見出しの一覧で、読んでいる節を強調します。長い目次（`Rqs/Rq001to010.md` など）は絞り込めます。
- **全文検索**（`/` で入力欄へ）: すべての語を含む行を文書ごとに表示します。結果を開くと、その行へ移動し語に印をつけます。
- **RQ 分冊の切り替え**: `Rqs/Rq001to010.md` のような分冊ファイルでは、`←` / `→` キーで前後の分冊へ移動します（文書の上部にもリンクがあります。表示中の言語を保ちます）。
- **ピン留め**: 文書ヘッダーのボタンでピンを付け外しします。ピンしたドキュメントはサイドバー上部に並び、`Alt+1`〜`Alt+9` で即座に開けます。
- **自動再読み込み**: Claude や自分がファイルを編集すると、ツリー、開いている文書、検索結果が更新されます（スクロール位置は保ちます）。
- ライト／ダーク（またはシステムに従う）、表示言語は英語か日本語。設定はブラウザに保存されます。

## セットアップ

必要なもの: [Node.js](https://nodejs.org/) 22 以降、[pnpm](https://pnpm.io/)。

```bash
cd Viewer
pnpm install
pnpm start          # http://127.0.0.1:5180/ を開く
```

## 2 回目以降

```bash
cd Viewer
pnpm install        # package.json の変更を pull したときだけ
pnpm start
```

別のフォルダの文書を読むときは `VIEWER_ROOT` を指定します（例: `VIEWER_ROOT=../../OtherRepo pnpm start`）。

## コマンド

| コマンド      | 内容                                            |
| ------------- | ----------------------------------------------- |
| `pnpm start`  | ビューワーを起動し、ブラウザで開く              |
| `pnpm dev`    | ブラウザを開かずに起動                          |
| `pnpm check`  | すべての確認: Prettier、ESLint、vue-tsc、Vitest |
| `pnpm test`   | 単体テストのみ                                  |
| `pnpm format` | Prettier で全ファイルを整形                     |

## 構成

Vite で配信する Vue 3 のシングルページアプリです。Vite プラグインがリポジトリのルート（親フォルダ）を読む読み取り専用の API を加えるため、別のサーバーは要りません。

```mermaid
flowchart LR
  Files[("リポジトリ<br/>*.md")] --> Api["Server/DocumentApiPlugin<br/>/api/documents, /api/document,<br/>/api/search, /api/raw"]
  Watcher["Server/DocumentWatcher<br/>fs.watch（再帰）"] -- "Vite HMR イベント<br/>文書の変更" --> Live["State/LiveUpdates"]
  Files --> Watcher
  Api --> Client["Api/DocumentApi"]
  Client --> Index["State/DocumentIndex<br/>英日の対、ツリー"]
  Live --> Index
  Index --> Sidebar["Components/Sidebar"]
  Client --> Page["Pages/DocumentPage"]
  Page --> Renderer["Markdown/MarkdownRenderer<br/>markdown-it、アンカー、行番号"]
  Renderer --> Content["Components/Document/MarkdownContent<br/>DOMPurify、リンク、Mermaid"]
  Page --> Outline["Components/Document/OutlinePanel"]
```

検索結果を開くとき:

```mermaid
sequenceDiagram
  participant U as 読者
  participant S as SearchPage
  participant P as DocumentPage
  participant M as MarkdownContent
  U->>S: 「slot lock」を入力
  S->>S: GET /api/search?q=slot lock
  U->>P: 結果をクリック（#/doc/Docs/Architecture.md?line=91&q=...）
  P->>P: GET /api/document、renderMarkdown（各ブロックに data-line）
  P->>M: html、検索語
  M->>M: サニタイズ、語に印、図を描画
  M-->>P: rendered
  P->>P: 91 行目以前に始まる最も内側のブロックへスクロールし強調
```

| フォルダ                        | 内容                                                                                                                                                           |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Server/`                       | Vite プラグイン: 文書一覧（`git ls-files`、使えなければフォルダを走査）、検索、ファイル監視、パスの制限（ルート外、`.git`、`node_modules`、`.env` は読まない） |
| `Shared/`                       | サーバーとクライアントの共通の型と関数                                                                                                                         |
| `Src/Documents/`                | `X.md`/`X.ja.md` の対、フォルダツリーと絞り込み                                                                                                                |
| `Src/Markdown/`                 | Markdown の描画、リンクの解決、構文強調、Mermaid、DOM の補助                                                                                                   |
| `Src/State/`                    | コンポーネントが共有する状態: 設定、文書一覧、自動更新、サイドバーの表示位置                                                                                   |
| `Src/Navigation/`               | 文書内リンクの動作                                                                                                                                             |
| `Src/Components/`、`Src/Pages/` | Vue の単一ファイルコンポーネント                                                                                                                               |
| `Src/I18n/`                     | 画面の文言（英語と日本語）                                                                                                                                     |
| `Tests/`                        | サーバーと純粋関数の Vitest 単体テスト                                                                                                                         |

経路は URL のハッシュを使うため、どの画面もブックマークできます: `#/doc/<パス>?h=<見出し>`、`#/doc/<パス>?line=<行>&q=<語>`、`#/search?q=<語>`。
