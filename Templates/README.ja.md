# テンプレート一覧

英語版（主）: [README.md](README.md)

研究の各段階で作る文書のテンプレートです。すべてのテンプレートに英語版（`X.md`、主）と日本語版（`X.ja.md`、副）があります。プロジェクトの研究ノートの言語（`/research-init` で決める）に合わせて使います。使い方の全体は [CLAUDE.md](../CLAUDE.md) の 1〜2 章にあります。

## 研究ノートの骨組み

[ResearchNotes/](ResearchNotes/README.ja.md) に `ResearchNotes/` フォルダ全体の骨組みがあります。`/research-init` が選んだ言語の組を `ResearchNotes/` にコピーし、`Templates/ResearchNotes/` を削除します。骨組み内のこれらのテンプレートへのリンクは骨組みの場所からの相対で書いてあり、コピーのときに 1 階層ぶん短くします。

## 中央文書のエントリ（`ResearchNotes/` の 1 つの文書に追記する）

| テンプレート | 追記先 | 段階 |
| --- | --- | --- |
| [DecisionEntry.ja.md](DecisionEntry.ja.md) | `ResearchOverview.md` の決定事項 | すべて |
| [DataSourceEntry.ja.md](DataSourceEntry.ja.md) | `DataSources.md` | 1. 立ち上げ |
| [LiteratureEntry.ja.md](LiteratureEntry.ja.md) | `Literature.md` | 2. 下地づくり以降 |
| [RqEntry.ja.md](RqEntry.ja.md) | 10 件ずつの分冊（`Rqs/Rq001to010.md`、…）に RQ ごとに 1 節、`ResearchQuestions.md` に索引の 1 行 | 3. 自由探索、5. 深掘り |
| [PaperThemeEntry.ja.md](PaperThemeEntry.ja.md) | `PaperThemes.md` | 4. 論文テーマ案 |
| [RerunEntry.ja.md](RerunEntry.ja.md) | `PendingReruns.md` | 共有コードの修正時 |

## 単独の文書（新しいファイルを作る）

| テンプレート | 置き場所 | 段階 |
| --- | --- | --- |
| [DomainNote.ja.md](DomainNote.ja.md) | `ResearchNotes/Background/<Topic>.md` | 2. 下地づくり |
| [Paper/README.ja.md](Paper/README.ja.md) | `ResearchNotes/Papers/<ThemeId>/README.md` | 6. 論文化パッケージ |
| [Paper/RelatedLiterature.ja.md](Paper/RelatedLiterature.ja.md) | `ResearchNotes/Papers/<ThemeId>/RelatedLiterature.md` | 6. 論文化パッケージ |
| [Paper/PaperFlow.ja.md](Paper/PaperFlow.ja.md) | `ResearchNotes/Papers/<ThemeId>/PaperFlow.md` | 6. 論文化パッケージ |
| [Paper/AnalysisNotebook.ja.md](Paper/AnalysisNotebook.ja.md) | `ResearchNotes/Papers/<ThemeId>/AnalysisNotebook.ipynb` の書き方 | 6. 論文化パッケージ |
| [Paper/RefereeReview.ja.md](Paper/RefereeReview.ja.md) | `ResearchNotes/Papers/<ThemeId>/RefereeReview.md` | 5〜6. 深掘り・論文化 |
| [Paper/ConfirmatoryPlan.ja.md](Paper/ConfirmatoryPlan.ja.md) | `ResearchNotes/Papers/<ThemeId>/ConfirmatoryPlan.md` | 7. 確証の設計 |
| [Paper/SubmissionCheck.ja.md](Paper/SubmissionCheck.ja.md) | `ResearchNotes/Papers/<ThemeId>/SubmissionCheck.md` | 8. 執筆 |
| [AgentRequest.ja.md](AgentRequest.ja.md) | 別のエージェントへの依頼書（チャットに貼る） | 随時 |
| [Handoff.ja.md](Handoff.ja.md) | 別のセッションへの引き継ぎ（チャットに出力） | 随時 |

## 共通の書き方

- 平易な言葉で書く。題や見出しは、対象・データ・方法か、問いそのものにする。洒落た言い回しや造語を使わない。
- 1 つの箇条に 1 つの主張。区間は `推定値 [下限, 上限]`、標本サイズを必ず添える。
- 探索の結果は「見られた」と書き、「確かめた」「示した」と書かない。
- 数値は公式の結果（`uv run research results show RQnnn`）からだけ取る。レビュー前の数値には「暫定」と付ける。
- 他の文書の内容は繰り返さず、エントリへのリンク（例：`Rqs/Rq041to050.md#rq042`）で指す。
- 節の見出しの直前に `<a id="rq001"></a>` のような小文字のアンカーを置く。見出しに日本語が入っても、`Rqs/Rq001to010.md#rq001` でリンクできるようにするため。

## ラベル

表や状態の欄で使う決まった言葉。英語との対応は [README.md](README.md#labels) の表にある。1 つのプロジェクトの中で言語を混ぜない。

| 欄 | 日本語 |
| --- | --- |
| RQ の状態 | 提案 / 実施中 / 暫定 / レビュー済 / 保留 / 却下 |
| RQ の判定 | 支持 / 不支持 / ゼロと同等 / 判定不能 / 記述のみ / — |
| 区分 | 探索 / 確証 |
| テーマでの RQ の役割 | 主結果 / 仕組み / 境界条件 / 対立仮説の排除 / 頑健性 / 記述 |
| 新規性 | 新規 / 新規寄り / 部分的に新規 / 既知（追試） |
| 価値 | ★★★ / ★★ / ★ |
| 投稿までの距離 | 近 / 中 / 遠 / 棄却 |
| テーマの状態 | 候補 / 深掘り中 / 論文化中 / 確証待ち / 執筆中 / 投稿済み / 取り下げ |
| 文献の照合 | 照合: 済 / 照合: 未 |
| 文献を読んだ範囲 | 全文 / 要旨 / 未取得 |
| 決めた人 | ユーザー / 委任 / 他エージェント経由 |
| データ源の状態 | 調査中 / 収集中 / 収集済み / 不採用 |
| 再実行の深刻度 | S1 / S2 / S3 |
| 再実行の状況 | 未実施 / 一部実施 / 完了 |
| 節の名前 | 現在の状況 / 決定事項 / 知見の一覧 / 訂正履歴 / 言えないこと |
