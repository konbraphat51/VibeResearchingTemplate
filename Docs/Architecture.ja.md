# 構成

英語版（主）: [Architecture.md](Architecture.md)

## リポジトリ

```mermaid
flowchart LR
  User((研究者)) -- 依頼・点検・決定 --> Claude[Claude Code]
  Claude -- スキル --> Skills[".claude/skills"]
  Claude -- 委任 --> Agents[".claude/agents<br/>rq-implementer / rq-reviewer<br/>literature-checker / note-writer"]
  Claude -- 執筆 --> Notes["ResearchNotes/<br/>中央文書"]
  Templates["Templates"] -. 書式 .-> Notes
  Agents -- コード --> Src["Src/ResearchKit/Analyses"]
  Src -- research analyze --> Results["DATA_ROOT/Results/Results.json"]
  Results -- results show --> Notes
  Hooks[".claude/hooks"] -. 防御 .-> Claude
```

## Python パッケージ `Src/ResearchKit`

| モジュール | 役割 |
| --- | --- |
| `Analysis.py` | `Analysis` 基底クラス（RQ ごとに 1 つ：`analysis_id`、`title`、`run(context) -> dict`）と `AnalysisContext`（データルート、図の保存先、シード） |
| `Analyses/` | RQ ごとのモジュール（`Rq<nnn><Name>.py`）。自動で見つかる |
| `Registry.py` | `discover_analyses()`：`Analyses` 以下の全モジュールを読み込み、具象クラスを ID ごとに返す。ID の重複はエラー |
| `Results.py` | `ResultStore`（データルートごとの Results.json と来歴：コミット、未コミットの有無、時刻、モジュール、モジュールのハッシュ、データルート）、スナップショット、`stale()`、`compare_results()` |
| `FileLock.py` | プロセス間のロック：マシン全体の分析スロット（`hold_slot`）と Results.json を書くときの短いロック（`hold_lock`）。終了したプロセスのロックは引き継ぐ |
| `Paths.py` | リポジトリのルート、`DATA_ROOT`（`.env` から。既定は `./Data`）、結果・図・ロックのフォルダ |
| `Cli.py` | `research` コマンド：`list`、`analyze`、`results show/snapshot/compare/stale` |

```mermaid
classDiagram
  class Analysis {
    <<abstract>>
    +analysis_id: str
    +title: str
    +run(context) dict
  }
  class AnalysisContext {
    +data_root: Path
    +figures_dir: Path
    +seed: int
  }
  class ResultStore {
    +results_dir: Path
    +load() dict
    +save_record(analysis, values, data_root) dict
    +snapshot(label) Path
    +stale(analyses) list
  }
  class Change {
    +analysis_id: str
    +key: str
    +kind: str
  }
  Analysis ..> AnalysisContext
  ResultStore ..> Analysis
  ResultStore ..> Change : compare_results()
```

## 分析の実行

```mermaid
sequenceDiagram
  participant C as research analyze RQ001
  participant R as Registry
  participant L as FileLock
  participant A as Rq001Name
  participant S as ResultStore
  C->>R: discover_analyses()
  R-->>C: {RQ001: Rq001Name}
  C->>L: hold_slot(locks, slots)
  L-->>C: スロット n（すべて使用中なら待つ）
  C->>A: run(context)
  A-->>C: values
  C->>L: スロットを解放
  C->>S: save_record(Rq001Name, values, data_root)
  S->>L: hold_lock(Results.json.lock)
  S-->>C: 来歴つきの記録
```

## `DATA_ROOT` の中身

| パス | 中身 |
| --- | --- |
| `Raw/<Source>/` | 収集した生データ |
| `Cache/` | 派生テーブル。元データや定義が変わったら消す |
| `Results/Results.json`、`Results/Snapshots/` | 公式の結果とスナップショット |
| `Review/<Topic>/` | 研究者が読む一覧（名前をマスク、固定シード） |
| `.locks/` | 分析スロットのロック |

文献の PDF は、`DATA_ROOT` にかかわらず、リポジトリ内の git 管理外の `Data/Papers/` に置きます（小さく、エージェントが読むため）。

別のデータルートを `--data-root` で渡せます。その結果は、そのフォルダの `Results/` に保存されます。確証用のデータルートを分けるのは、ユーザーが明示的に指示したときだけです。

## フック

| フック | 時点 | 内容 |
| --- | --- | --- |
| `SessionBrief.py` | SessionStart | git の状態、使用中のスロット、研究の現在の状況を表示 |
| `GuardEdits.py` | PreToolUse（Edit/Write/Bash/PowerShell） | 中央文書の日付つきコピー、強制 push、実データでの `--no-lock`、プロジェクト固有の欠陥パターンを止める |
| `BlockLongHeredoc.py` | PreToolUse（Bash） | 200 行を超える heredoc、または非 ASCII を含み 30 行を超える heredoc を止める |
| `WarnUncommitted.py` | Stop | 未コミットの変更を 1 回だけ知らせる |

フックは標準ライブラリだけを使い、`uv run --no-project python` で動きます。フック自体が失敗したときは作業を止めません。

## ドキュメントビューワー `Viewer/`

リポジトリの Markdown を読むための Vue 3 + Vite のアプリです。Vite プラグイン（`Viewer/Server/`）がリポジトリのルートを読む読み取り専用の API を提供し、ファイルの変更をページに送ります。アプリ（`Viewer/Src/`）は markdown-it で文書を描画し、`X.md`/`X.ja.md` を対にまとめ、ファイルツリー・目次・全文検索を提供します。Python パッケージには依存しません。詳細と図: [Viewer/README.ja.md](../Viewer/README.ja.md#構成)。
