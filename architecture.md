# ポモドーロタイマーWebアプリ アーキテクチャ案

## 1. ディレクトリ構成案

```
1.pomodoro/
├── app.py                # Flaskアプリ本体
├── config.py             # 設定ファイル（テスト用設定含む）
├── services/
│   └── timer_service.py  # タイマー等のビジネスロジック
├── static/
│   ├── css/
│   │   └── style.css     # スタイルシート
│   └── js/
│       └── timer.js      # タイマーのロジック
├── templates/
│   └── index.html        # メイン画面テンプレート
├── tests/
│   ├── test_app.py
│   └── test_timer_service.py
└── requirements.txt      # 依存パッケージ
```

---

## 2. アーキテクチャ概要

### バックエンド（Flask）
- 画面表示用のルーティング（例：`/`）
- 必要に応じてAPIエンドポイント（例：履歴保存/取得）
- ビジネスロジック（タイマー・履歴管理等）は`services/`配下に分離
- 設定ファイル（`config.py`）でテスト用設定も管理

### フロントエンド（HTML/CSS/JavaScript）
- UIはJinja2テンプレート（`index.html`）で作成
- タイマー制御・状態遷移は`timer.js`で実装
- デザインは`style.css`で調整
- 必要に応じてAjaxでAPIと通信

---

## 3. テスト容易性への配慮

- バックエンドのロジックは関数・クラスとして分離し、ユニットテスト可能に
- APIはRESTfulに設計し、入出力仕様を明確化
- テスト用設定（TestingConfig）を用意
- `tests/`ディレクトリでpytest等による自動テストを実装
- JavaScriptのロジックも関数化し、Jest等で単体テスト可能に
- CI/CD（GitHub Actions等）で自動テスト実行
- 依存パッケージは`requirements.txt`等で明示

---

## 4. 拡張性・保守性

- ユーザー管理やDB連携が必要な場合はFlask側で拡張
- SPA化やフロントエンドフレームワーク導入も将来的に検討可能

---

この構成により、シンプルかつテスト・拡張・保守がしやすいWebアプリケーション開発が可能です。