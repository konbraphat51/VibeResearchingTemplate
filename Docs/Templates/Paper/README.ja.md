# 論文化パッケージの目次

英語版（主）: [README.md](README.md)

`ResearchNotes/Papers/<ThemeId>/README.md` として作る。1 つの論文テーマ（`PaperThemes.md` の T 番号）を論文にするための材料を 1 つのフォルダにまとめる。速報版と本論文のように版を分けるときは `<ThemeId>_<版>`（例：`T01_Preliminary`）のフォルダにする。

## 書式

```markdown
# T01：<題>

- **テーマ**：[PaperThemes.md#t01](../../PaperThemes.md#t01)
- **版と形式**：<例：国内学会の口頭発表、日本語 2 段組み 6 頁> / <想定する投稿先>
- **区分**：探索の結果による速報 / 確証の結果による本論文
- **状態**：<作成中 / 文案完成 / 確証待ち / 執筆中（本文はユーザー） / 投稿済み>
- **原稿**：<ユーザーが書く原稿の場所。例：`Writing/T01/Main.tex`。Claude は編集しない>

## 主張

- この版で言う主張を 1〜3 個。これ以外は言わない。
- 主張から外したもの（別のテーマ・別の版へ移したもの）：<一覧と移し先>

## 中身

| ファイル | 中身 | 状態 |
| --- | --- | --- |
| [RelatedLiterature.md](RelatedLiterature.md) | 関連文献の再調査と、本研究との関係 | |
| [PaperFlow.md](PaperFlow.md) | 論文の流れ（箇条書きの詳細な文案、図表つき） | |
| `AnalysisNotebook.ipynb` | 主張を支える分析を独立に再現するノートブック | |
| [RefereeReview.md](RefereeReview.md) | 査読者の立場からの精査と対応 | |
| [ConfirmatoryPlan.md](ConfirmatoryPlan.md) | 確証の計画（確証を行う場合） | |
| [SubmissionCheck.md](SubmissionCheck.md) | 投稿前の監査 | |
| `Figures/` | 論文用の図（再現ノートブックが出力） | |

## 使う分析

| RQ | 論文での役割 | 状態 |
| --- | --- | --- |
| [RQ001](../../AnalysisResults.md#rq001) | 主結果 / 頑健性 / 補足 | レビュー済 |

## 履歴

- YYYY-MM-DD：<作成、範囲の変更、主張の変更>
```
