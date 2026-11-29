# build/（プロトタイプの元ファイル）

公開ページ `../index.html` は、ここにある `app.html` から作っています。画面を直すときは `app.html` を編集し、次のコマンドで `index.html` を作り直してください。

```
cd build
npm install      # 初回のみ
python3 build.py
```

- `app.html` … アプリ本体（HTML・CSS・JavaScript が1ファイル）
- `tw-app.config.js` … Tailwind の設定（色・フォント・アニメーション）
- `jobs_data.py` … 仕事30種のデータ（参考。実データは `app.html` 内にあります）

## 補足
- 線画アイコンは [Lucide](https://lucide.dev)（ISCライセンス）のものを `app.html` に埋め込んでいます。
- 仕事の説明・進路ルートは「一例」です。公開前に現場の方や専門家への確認が必要です。
