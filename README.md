# 髙橋 春喜 ポートフォリオ

https://haru-ki417.github.io/portfolio/

同志社大学 生命医科学部（医療情報学）髙橋春喜のポートフォリオサイトです。
制作物 14 件の概要と事例ページ（`case-01.html` 〜 `case-14.html`）、英語版（`en.html`）があります。
印刷・提出用の PDF 版（[`takahashi-haruki-portfolio.pdf`](takahashi-haruki-portfolio.pdf)、A4・5 ページ）は `print.html` から作っています。
多くの制作物は、「その場で試す」から、ページを離れずにそのまま試せます。

| 制作物 | ブラウザーで開く |
|---|---|
| MyDicomViewer | https://haru-ki417.github.io/MyDicomViewer/ |
| Abbild | https://haru-ki417.github.io/Abbild/ |
| AI-SHOW（VITAL ROOM Web 版） | https://haru-ki417.github.io/Harinezumi-AI-Hack/ |
| Pulse & Mind Study | https://pulsemind-datzdltheb62e.azurewebsites.net |
| TremorScope | https://haru-ki417.github.io/TremorScope/ |
| VolumeScope | https://haru-ki417.github.io/VolumeScope/ |
| QuantScope | https://haru-ki417.github.io/QuantScope/ |
| LedgerScope | https://haru-ki417.github.io/LedgerScope/ |
| HospitalScope | https://haru-ki417.github.io/HospitalScope/ |
| CapexScope | https://haru-ki417.github.io/CapexScope/ |
| 脳波による認知症の識別 | https://haru-ki417.github.io/eeg-alzheimer/ |
| 資格試験のスマホ演習アプリ（13 本） | 下の表と `case-13.html` |

## 資格試験のスマホ演習アプリ（13 本）

| アプリ | ブラウザーで開く |
|---|---|
| 統計検定2級 | https://haru-ki417.github.io/stat2-app/ |
| G検定 | https://haru-ki417.github.io/g-kentei-app/ |
| DS検定 | https://haru-ki417.github.io/ds-kentei-app/ |
| 基本情報技術者 | https://haru-ki417.github.io/fe-app/ |
| 応用情報 科目B | https://haru-ki417.github.io/ap-b-app/ |
| 医療情報技師 | https://haru-ki417.github.io/hcit-app/ |
| 理学療法士 | https://haru-ki417.github.io/pt-app/ |
| 理学療法士 過去問 | https://haru-ki417.github.io/pt-kakomon/ |
| 日商簿記3級 | https://haru-ki417.github.io/boki3-app/ |
| 日商簿記2級 | https://haru-ki417.github.io/boki2-app/ |
| FP3級 | https://haru-ki417.github.io/fp3-app/ |
| 知財検定3級 | https://haru-ki417.github.io/chizai3-app/ |
| 個人情報保護士 | https://haru-ki417.github.io/hogoshi-app/ |

## サイトのしくみ

- ライトモード（心電図の記録紙）とダークモード（ベッドサイドモニター）を切り替えられます（最初は端末の設定に合わせます）
- トップの「制作物モニター」のチャンネルや、上の絞り込みで、制作物を領域ごとに表示できます
- 制作物の一覧（目次）から各制作物へ移動でき、絞り込むと対象外の制作物が薄くなります
- 「技術と制作物のつながり」で、技術を選ぶと使った制作物が、制作物を選ぶと使った技術が光ります
- 各制作物の画面は、押すと大きく表示されます（前後の画面へは矢印キーやスワイプで移動）。事例ページの図も同じように拡大でき、読んだ位置が上のバーでわかります
- 「実績・活動」には AtCoder のレーティングの推移と上位の成績を載せています
- 事例ページの構成図は、データの流れに沿って順に組み上がります。ハードウェアを使う制作物には、回路図を 2D と 3D（回して見られる）の両方で載せています

PDF 版は `print.html` をブラウザーで A4・倍率 97% で印刷（PDF に保存）して作り直せます。

ビルド不要の静的サイトです（GitHub Pages: Deploy from a branch → `main` / `(root)`）。
3D の回路図には [three.js](https://threejs.org/)（MIT ライセンス、`assets/vendor/three/`）を使っています。
