# VibeResearchingTemplate

英語版（主）: [README.md](README.md)

Claude Code に研究作業の大半（オープンデータの収集、分析コードの作成と実行、文献調査、ノートの執筆）を任せ、研究者は方向づけ・点検・論文本文の執筆を担う形の研究のためのテンプレートリポジトリです。

この形で進めた複数のプロジェクトの作業パターンをまとめています。

- **段階的な流れ**（立ち上げ → 下地づくり → 自由探索 → 論文テーマ案 → 深掘り → 論文化パッケージ → 執筆。確証の段階は任意で、指示があるときだけ行う）。段階ごとに Claude Code のスキルと文書のテンプレートがあります。
- **中央文書**：RQ 索引（RQ ごとの節は 10 件ずつの分冊）・論文テーマ案（ほかに文献、データ源、決定事項、再実行の台帳）を、日付で分けずにそれぞれ 1 つの文書で更新します。
- **研究の質を守る決まり**：レビューを通るまで数値を書かない、見つけた欠陥の種類をチェックリストとフックにする、意味の判定を AI の根拠にしない、照合済みの文献だけを引用する。事前登録、凍結、探索と確証の区別は、明示的に指示しない限り行いません。
- **小さな Python のキット**（`research` コマンド）：分析モジュールを自動で見つけ、マシン全体のスロットロックの下で実行し、結果を来歴・スナップショット・差分とともに保存します。
- **ドキュメントビューワー**（`Viewer/`）：リポジトリのすべての Markdown を、ファイルツリー・目次・全文検索・英日の切替・自動再読み込みつきで読めるローカルの Web GUI です。

## セットアップ

必要なもの：[uv](https://docs.astral.sh/uv/)、git、[Claude Code](https://claude.com/claude-code)。

```bash
git clone <このテンプレートから作ったリポジトリ>
cd <リポジトリ>
uv sync
cp .env.example .env        # DATA_ROOT と API キーを記入
uv run pytest -q
```

リポジトリで Claude Code を開き、研究関心を添えて `/research-init` を実行します。

```text
/research-init <研究関心>を軸に、オープンデータで探索できそうですか？
```

`/research-init` は研究ノートの言語も決めます（既定は依頼の言語）。`Templates/ResearchNotes/` の英語と日本語の骨組みのうち、選んだ方から `ResearchNotes/` を作り、骨組みは削除します。

`CLAUDE.md` は `CLAUDE.base.md`（共通の規約）の研究向けの拡張です。Claude Code は両方を読みます。

任意：ビューワーで文書を読むには、[Node.js](https://nodejs.org/) 22 以降と [pnpm](https://pnpm.io/) を入れ、`cd Viewer && pnpm install && pnpm start` を実行します（[Viewer/README.ja.md](Viewer/README.ja.md) を参照）。

## 2 回目以降

```bash
uv sync                      # 変更を pull した後
uv run research results stale
```

Claude Code を開くと、セッション開始時のフックが git の状態と `ResearchNotes/ResearchOverview.md` の「現在の状況」を表示します。

Claude の作業中に文書を読むには `cd Viewer && pnpm start` を実行します。ファイルが変わると開いている文書も再読み込みされます。

## 主なコマンド

| コマンド | 内容 |
| --- | --- |
| `uv run research list` | 分析モジュール（`Src/ResearchKit/Analyses/Rq*.py`）の一覧 |
| `uv run research analyze RQ001 [RQ002 ...\|all]` | スロットロックの下で分析を実行し、来歴つきで結果を保存（`--data-root`、`--slots`） |
| `uv run research results show RQ001` | 保存した結果を 1 件表示 |
| `uv run research results snapshot --label <名前>` | 変更の前に結果を写す |
| `uv run research results compare <前.json> <後.json>` | 符号の反転・有意性の変化・大きな変化を一覧 |
| `uv run research results stale` | 結果がないか、コードより古い分析の一覧 |
| `uv run black --check . && uv run ruff check . && uv run mypy && uv run pytest -q` | すべての確認 |
| `cd Viewer && pnpm start` | ドキュメントビューワーを http://127.0.0.1:5180/ で開く |
| `cd Viewer && pnpm check` | ビューワーの確認（Prettier、ESLint、vue-tsc、Vitest） |

## Claude Code への依頼の例

| 段階 | スキル | 依頼の例 |
| --- | --- | --- |
| 1. 立ち上げ | `/research-init` | 「〜を軸に、オープンデータで探索できそうですか？」「認証情報を .env に入れました」 |
| 2. 下地づくり | （直接） | 「〜の仕様や公式・コミュニティの情報を調べつくし、今後 RQ を発案できるようにメモを作成」 |
| 3. 自由探索 | `/rq-cycle` | 「〜という関心に基づいて、新しいアプローチも含めて自由に RQ を立てて分析してください。目安 30 件」「今から 5 時間、自由に分析を続けて」 |
| 4. 論文テーマ案 | `/paper-themes` | 「複数の分析結果を統合し、関連文献と照らして、論文投稿の価値があるテーマ案を出して。成熟していないものも含めて」「投稿までの距離の列を」 |
| 5. 深掘り | `/rq-cycle` | 「T03 の学術的意義を高めるのに必要な分析を計画し、実施してください」 |
| 6. 論文化パッケージ | `/paper-package` | 「T03 について、文献調査・再現用ノートブック・箇条書きの文案（図表つき）を作成」 |
| 7. 確証（明示的な指示があるときだけ） | `/confirmatory-plan` | 「T03 の確証の計画を立てて」 |
| 8. 執筆 | `/submission-check` | 「投稿前の監査を」 |
| 随時 | `/literature-survey` | 「〜について先行研究を調べて。検索式と未入手文献の一覧も」「T03 の新規性を文献で確認して」 |
| 随時 | `/handoff` | 「別のセッションに引き継ぐので資料を」 |

状況の確認は「現在の状況は？」、資源の調整は「単一エージェントで」「3 エージェントぐらいで」「シングルスレッドに」のように短く伝えれば、CLAUDE.md の決まりに従って切り替えます。

## 構成

| パス | 中身 |
| --- | --- |
| `CLAUDE.md`、`CLAUDE.base.md` | Claude Code 向けの研究拡張と共通の規約 |
| `Templates/ResearchNotes/` | 研究ノートの骨組み（英語と日本語）。`/research-init` が選んだ言語を `ResearchNotes/` にコピーする |
| `ResearchNotes/` | `/research-init` が作る。中央文書、下地メモ、論文化パッケージ（1 つのプロジェクトで 1 言語） |
| `Templates/` | 各段階の文書のテンプレート。英語（`X.md`）と日本語（`X.ja.md`）、ラベルの対応表つき |
| `Docs/AnalysisGotchas.ja.md` | 実装者とレビュアーのための欠陥チェックリスト（英語版が主） |
| `Docs/Architecture.ja.md` | コードの構成 |
| `Src/ResearchKit/` | 分析の実行、結果の保存、CLI |
| `Tests/` | テスト |
| `Viewer/` | ドキュメントビューワー（Vue + Vite）。[Viewer/README.ja.md](Viewer/README.ja.md) を参照 |
| `.claude/` | サブエージェント、スキル、フック、設定 |
| `Data/`（git 管理外、または `DATA_ROOT`） | 生データ、キャッシュ、結果、人が読む一覧、論文の PDF |

## ライセンス

[LICENSE](LICENSE) を参照してください。
