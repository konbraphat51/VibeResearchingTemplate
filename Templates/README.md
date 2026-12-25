# Templates

Japanese version: [README.ja.md](README.ja.md)

Every template for the documents of a research project. Each exists in English (`X.md`, primary) and Japanese (`X.ja.md`, secondary). Use the language the project's research notes are written in (chosen at `/research-init`). The overall workflow is in [CLAUDE.md](../CLAUDE.md) §1–2.

There are three kinds of templates:

| Kind | Where | What it is | Used |
| --- | --- | --- | --- |
| Skeletons | [ResearchNotes/](ResearchNotes/README.md) | The empty central documents and folder READMEs that make up `ResearchNotes/` | Once, at `/research-init`; the folder is then deleted |
| Entry templates | `Templates/*Entry.md` | The format of one entry (an RQ, a decision, a work…) appended to a central document | Every time an entry is added |
| Document templates | `Templates/DomainNote.md`, `Paper/`, `AgentRequest.md`, `Handoff.md` | The format of a document that is a file of its own | Every time such a file is created |

## 1. Skeletons of `ResearchNotes/` (`Templates/ResearchNotes/`)

`/research-init` copies the chosen language's set to `ResearchNotes/` (`X.ja.md` becomes `X.md` for Japanese) and deletes `Templates/ResearchNotes/`. Links to the entry templates inside the skeletons are written relative to the skeleton's location; the copy shortens them by one level.

| Skeleton | Becomes | Holds | Entry template |
| --- | --- | --- | --- |
| [ResearchNotes/README.md](ResearchNotes/README.md) | `ResearchNotes/README.md` | Guide to the folder: central documents and sub-folders | – |
| [ResearchNotes/ResearchOverview.md](ResearchNotes/ResearchOverview.md) | `ResearchNotes/ResearchOverview.md` | Interest, scope, data, decision log, current state, open work (read first) | [DecisionEntry](DecisionEntry.md) |
| [ResearchNotes/ResearchQuestions.md](ResearchNotes/ResearchQuestions.md) | `ResearchNotes/ResearchQuestions.md` | Index of every RQ (one row each), batches, findings across RQs | [RqEntry](RqEntry.md) |
| [ResearchNotes/PaperThemes.md](ResearchNotes/PaperThemes.md) | `ResearchNotes/PaperThemes.md` | Every paper theme with value, novelty and distance to submission | [PaperThemeEntry](PaperThemeEntry.md) |
| [ResearchNotes/Literature.md](ResearchNotes/Literature.md) | `ResearchNotes/Literature.md` | Verified works and the hand-fetch list | [LiteratureEntry](LiteratureEntry.md) |
| [ResearchNotes/DataSources.md](ResearchNotes/DataSources.md) | `ResearchNotes/DataSources.md` | Data sources, access, limits, terms of use | [DataSourceEntry](DataSourceEntry.md) |
| [ResearchNotes/PendingReruns.md](ResearchNotes/PendingReruns.md) | `ResearchNotes/PendingReruns.md` | Shared-code fixes whose RQs are not re-run yet | [RerunEntry](RerunEntry.md) |
| [ResearchNotes/Rqs/README.md](ResearchNotes/Rqs/README.md) | `ResearchNotes/Rqs/README.md` | Guide to the RQ part files (`Rq001to010.md`, …; the first is created with the first RQ) | [RqEntry](RqEntry.md) |
| [ResearchNotes/Background/README.md](ResearchNotes/Background/README.md) | `ResearchNotes/Background/README.md` | Guide to the domain notes, one file per topic | [DomainNote](DomainNote.md) |
| [ResearchNotes/Papers/README.md](ResearchNotes/Papers/README.md) | `ResearchNotes/Papers/README.md` | Guide to the paper packages, one folder per theme | [Paper/](Paper/README.md) |

## 2. Entry templates (appended to one document in `ResearchNotes/`)

| Template | Appended to | Stage |
| --- | --- | --- |
| [DecisionEntry.md](DecisionEntry.md) | Decisions in `ResearchOverview.md` | all |
| [DataSourceEntry.md](DataSourceEntry.md) | `DataSources.md` | 1. Setup |
| [LiteratureEntry.md](LiteratureEntry.md) | `Literature.md` | 2. Background and later |
| [RqEntry.md](RqEntry.md) | one section per RQ in a part file of ten RQs, `Rqs/Rq001to010.md`, …, and a row in `ResearchQuestions.md` | 3. Free exploration, 5. Deepening |
| [PaperThemeEntry.md](PaperThemeEntry.md) | `PaperThemes.md` | 4. Paper themes |
| [RerunEntry.md](RerunEntry.md) | `PendingReruns.md` | after shared-code fixes |

## 3. Document templates (a new file)

| Template | Location | Stage |
| --- | --- | --- |
| [DomainNote.md](DomainNote.md) | `ResearchNotes/Background/<Topic>.md` | 2. Background |
| [Paper/README.md](Paper/README.md) | `ResearchNotes/Papers/<ThemeId>/README.md` | 6. Paper package |
| [Paper/RelatedLiterature.md](Paper/RelatedLiterature.md) | `ResearchNotes/Papers/<ThemeId>/RelatedLiterature.md` | 6. Paper package |
| [Paper/PaperFlow.md](Paper/PaperFlow.md) | `ResearchNotes/Papers/<ThemeId>/PaperFlow.md` | 6. Paper package |
| [Paper/AnalysisNotebook.md](Paper/AnalysisNotebook.md) | how to write `ResearchNotes/Papers/<ThemeId>/AnalysisNotebook.ipynb` | 6. Paper package |
| [Paper/RefereeReview.md](Paper/RefereeReview.md) | `ResearchNotes/Papers/<ThemeId>/RefereeReview.md` | 5–6. Deepening, paper package |
| [Paper/ConfirmatoryPlan.md](Paper/ConfirmatoryPlan.md) | `ResearchNotes/Papers/<ThemeId>/ConfirmatoryPlan.md` | 7. Confirmation (only on explicit request) |
| [Paper/SubmissionCheck.md](Paper/SubmissionCheck.md) | `ResearchNotes/Papers/<ThemeId>/SubmissionCheck.md` | 8. Writing |
| [AgentRequest.md](AgentRequest.md) | a request to another agent (pasted into a chat) | any time |
| [Handoff.md](Handoff.md) | a handoff to another session (output in the chat) | any time |

## Common writing rules

- Exception: files under `ResearchNotes/Papers/<ThemeId>/` are self-contained and repeat what they need from other notes (see [Paper/README.md](Paper/README.md#self-containment)).

- Write plainly. Titles and headings name the object, data and method, or state the question. No catchy phrases or coined terms.
- One claim per bullet. Intervals as `estimate [lower, upper]`, always with the sample size.
- Word results no more strongly than the evidence supports. Do not label them exploratory or confirmatory unless the user explicitly asked for that split (`CLAUDE.md` §3 rule 8).
- Take numbers only from the official results (`uv run research results show RQnnn`). Mark numbers before review as provisional.
- Do not repeat other documents; link to the entry (e.g. `Rqs/Rq041to050.md#rq042`).
- Put a lower-case anchor such as `<a id="rq001"></a>` right before an entry's heading, so `Rqs/Rq001to010.md#rq001` works even when the heading contains non-ASCII text.

## Labels

`awaiting confirmation` (`確証待ち`) is used only when the user asked for confirmation.

Fixed labels used in tables and status fields. Use the column of the notes' language; never mix languages in one project.

| Field | English | 日本語 |
| --- | --- | --- |
| RQ status | proposed / in progress / provisional / reviewed / on hold / rejected | 提案 / 実施中 / 暫定 / レビュー済 / 保留 / 却下 |
| RQ verdict | supported / not supported / equivalent to zero / inconclusive / descriptive only / — | 支持 / 不支持 / ゼロと同等 / 判定不能 / 記述のみ / — |
| Analysis type (only if the user asked for the split) | exploratory / confirmatory | 探索 / 確証 |
| Role of an RQ in a theme | main result / mechanism / boundary condition / rival ruled out / robustness / description | 主結果 / 仕組み / 境界条件 / 対立仮説の排除 / 頑健性 / 記述 |
| Novelty | new / mostly new / partly new / known (replication) | 新規 / 新規寄り / 部分的に新規 / 既知（追試） |
| Value | ★★★ / ★★ / ★ | ★★★ / ★★ / ★ |
| Distance to submission | near / medium / far / rejected | 近 / 中 / 遠 / 棄却 |
| Theme status | candidate / deepening / packaging / awaiting confirmation / writing / submitted / withdrawn | 候補 / 深掘り中 / 論文化中 / 確証待ち / 執筆中 / 投稿済み / 取り下げ |
| Literature verified | verified: yes / verified: no | 照合: 済 / 照合: 未 |
| Literature read | full text / abstract / not obtained | 全文 / 要旨 / 未取得 |
| Decision made by | user / delegated / via another agent | ユーザー / 委任 / 他エージェント経由 |
| Data source status | surveying / collecting / collected / not used | 調査中 / 収集中 / 収集済み / 不採用 |
| Rerun severity | S1 / S2 / S3 | S1 / S2 / S3 |
| Rerun status | open / partly done / done | 未実施 / 一部実施 / 完了 |
| Section names | Current state / Decisions / Findings / Corrections / What this does not show | 現在の状況 / 決定事項 / 知見の一覧 / 訂正履歴 / 言えないこと |
