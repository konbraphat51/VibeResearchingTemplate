# テンプレート一覧

研究の各段階で作る文書のテンプレートです。エージェントが読む前提で、日本語だけで書いています。使い方の全体は [CLAUDE.md](../../CLAUDE.md) の 1〜2 章にあります。

## 中央文書のエントリ（`ResearchNotes/` の 1 つの文書に追記する）

| テンプレート | 追記先 | 段階 |
| --- | --- | --- |
| [DecisionEntry.md](DecisionEntry.md) | `ResearchOverview.md` の決定事項 | すべて |
| [DataSourceEntry.md](DataSourceEntry.md) | `DataSources.md` | 1. 立ち上げ |
| [LiteratureEntry.md](LiteratureEntry.md) | `Literature.md` | 2. 下地づくり以降 |
| [RqEntry.md](RqEntry.md) | `ResearchQuestions.md` | 3. 自由探索 |
| [AnalysisResultEntry.md](AnalysisResultEntry.md) | `AnalysisResults.md` | 3. 自由探索、5. 深掘り |
| [PaperThemeEntry.md](PaperThemeEntry.md) | `PaperThemes.md` | 4. 論文テーマ案 |
| [RerunEntry.md](RerunEntry.md) | `PendingReruns.md` | 共有コードの修正時 |

## 単独の文書（新しいファイルを作る）

| テンプレート | 置き場所 | 段階 |
| --- | --- | --- |
| [DomainNote.md](DomainNote.md) | `ResearchNotes/Background/<Topic>.md` | 2. 下地づくり |
| [Paper/README.md](Paper/README.md) | `ResearchNotes/Papers/<ThemeId>/README.md` | 6. 論文化パッケージ |
| [Paper/RelatedLiterature.md](Paper/RelatedLiterature.md) | `ResearchNotes/Papers/<ThemeId>/RelatedLiterature.md` | 6. 論文化パッケージ |
| [Paper/PaperFlow.md](Paper/PaperFlow.md) | `ResearchNotes/Papers/<ThemeId>/PaperFlow.md` | 6. 論文化パッケージ |
| [Paper/AnalysisNotebook.md](Paper/AnalysisNotebook.md) | `ResearchNotes/Papers/<ThemeId>/AnalysisNotebook.ipynb` の書き方 | 6. 論文化パッケージ |
| [Paper/RefereeReview.md](Paper/RefereeReview.md) | `ResearchNotes/Papers/<ThemeId>/RefereeReview.md` | 5〜6. 深掘り・論文化 |
| [Paper/ConfirmatoryPlan.md](Paper/ConfirmatoryPlan.md) | `ResearchNotes/Papers/<ThemeId>/ConfirmatoryPlan.md` | 7. 確証の設計 |
| [Paper/SubmissionCheck.md](Paper/SubmissionCheck.md) | `ResearchNotes/Papers/<ThemeId>/SubmissionCheck.md` | 8. 執筆 |
| [AgentRequest.md](AgentRequest.md) | 別のエージェントへの依頼書（チャットに貼る） | 随時 |
| [Handoff.md](Handoff.md) | 別のセッションへの引き継ぎ（チャットに出力） | 随時 |

## 共通の書き方

- 平易な言葉で書く。題や見出しは、対象・データ・方法か、問いそのものにする。洒落た言い回しや造語を使わない。
- 1 つの箇条に 1 つの主張。区間は `推定値 [下限, 上限]`、標本サイズを必ず添える。
- 探索の結果は「見られた」と書き、「確かめた」「示した」と書かない。
- 数値は公式の結果（`uv run research results show RQnnn`）からだけ取る。レビュー前の数値には「暫定」と付ける。
- 他の文書の内容は繰り返さず、エントリへのリンク（例：`AnalysisResults.md#rq042`）で指す。
- 節の見出しの直前に `<a id="rq001"></a>` のような小文字のアンカーを置く。見出しに日本語が入っても、`AnalysisResults.md#rq001` でリンクできるようにするため。
