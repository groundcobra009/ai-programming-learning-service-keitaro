# LP設計書

## AIコードレビューサービス「CodeMentor AI」

---

## 1. ページ概要

| 項目 | 内容 |
|------|------|
| ページ名 | ランディングページ（トップページ） |
| パス | `/` |
| 目的 | サービス紹介、新規登録・ログインへの誘導 |
| ターゲット | プログラミング学習中の社会人・学生 |

---

## 2. デザインコンセプト

### 2.1 カラーパレット

```
【ライトモード】
- Primary: #6366F1 (Indigo)
- Secondary: #EC4899 (Pink)
- Background: #FAFAFA
- Surface: #FFFFFF
- Text Primary: #1F2937
- Text Secondary: #6B7280

【ダークモード】
- Primary: #818CF8 (Indigo Light)
- Secondary: #F472B6 (Pink Light)
- Background: #0F172A (Slate 900)
- Surface: #1E293B (Slate 800)
- Text Primary: #F1F5F9
- Text Secondary: #94A3B8
```

### 2.2 タイポグラフィ

| 要素 | フォント | サイズ | ウェイト |
|------|----------|--------|----------|
| Hero タイトル | Noto Sans JP | 48px (mobile: 32px) | Bold |
| サブタイトル | Noto Sans JP | 20px (mobile: 16px) | Regular |
| セクションタイトル | Noto Sans JP | 32px (mobile: 24px) | Bold |
| 本文 | Noto Sans JP | 16px | Regular |

### 2.3 デザイン特徴

- グラデーション背景（ヒーローセクション）
- カードベースのレイアウト
- アイコンを活用した視覚的な説明
- ゆったりとした余白
- 丸みを帯びたコンポーネント

---

## 3. セクション構成

```
┌─────────────────────────────────────┐
│           Header                    │
│  Logo    [ログイン] [新規登録]       │
├─────────────────────────────────────┤
│                                     │
│         Hero Section                │
│   キャッチコピー                     │
│   サブコピー                         │
│   [無料で始める] [詳しく見る]         │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       Features Section              │
│   ┌─────┐ ┌─────┐ ┌─────┐          │
│   │特徴1│ │特徴2│ │特徴3│          │
│   └─────┘ └─────┘ └─────┘          │
│                                     │
├─────────────────────────────────────┤
│                                     │
│      How It Works Section           │
│   Step1 → Step2 → Step3             │
│                                     │
├─────────────────────────────────────┤
│                                     │
│         CTA Section                 │
│   今すぐ始めよう！                   │
│   [無料で始める]                     │
│                                     │
├─────────────────────────────────────┤
│           Footer                    │
│   © 2024 CodeMentor AI              │
└─────────────────────────────────────┘
```

---

## 4. 各セクション詳細設計

### 4.1 Header

| 要素 | 内容 | アクション |
|------|------|------------|
| ロゴ | CodeMentor AI | トップへスクロール |
| ログインボタン | テキストボタン | /login へ遷移 |
| 新規登録ボタン | Containedボタン | /signup へ遷移 |
| ダークモード切替 | アイコンボタン | テーマ切り替え |

**スタイル:**
- 背景: 透明 → スクロール時に背景色
- Position: sticky
- 高さ: 64px

### 4.2 Hero Section

**キャッチコピー:**
```
AIがあなたのコードを
プロレベルに導く
```

**サブコピー:**
```
24時間いつでも、あなたのコードをAIが詳しくレビュー。
改善点の指摘から修正例まで、独学でも確実に成長できます。
```

**CTA ボタン:**
| ボタン | スタイル | アクション |
|--------|----------|------------|
| 無料で始める | Contained (Primary) | /signup へ遷移 |
| 詳しく見る | Outlined | Features へスクロール |

**背景:**
- グラデーション: Primary → Secondary (斜め)
- ダークモード: より暗いグラデーション

### 4.3 Features Section（サービス特徴3つ）

**セクションタイトル:** 
```
なぜCodeMentor AIが選ばれるのか
```

| # | アイコン | タイトル | 説明 |
|---|----------|----------|------|
| 1 | ⚡ (Bolt) | 瞬時にフィードバック | コードを入力するだけで、数秒でAIが詳細なレビューを提供。待ち時間なしで学習を継続できます。 |
| 2 | 🎯 (Target) | 具体的な改善提案 | 問題点の指摘だけでなく、どう修正すべきかの具体例を提示。実践的なスキルが身につきます。 |
| 3 | 🕐 (Clock) | 24時間いつでも利用可能 | 深夜でも早朝でも、あなたのペースで学習できます。メンターの予約は不要です。 |

**カードスタイル:**
- 背景: Surface
- 角丸: 16px
- シャドウ: elevation 2
- ホバー: elevation 4 + translateY(-4px)
- アイコン: 48px, Primary color

### 4.4 How It Works Section（使い方ステップ）

**セクションタイトル:**
```
3ステップで始められる
```

| Step | アイコン | タイトル | 説明 |
|------|----------|----------|------|
| 1 | 📝 | コードを入力 | レビューしてほしいコードをエディタに貼り付けるだけ |
| 2 | 🤖 | AIがレビュー | Claude AIがコードを分析し、改善点を詳しく解説 |
| 3 | 📈 | スキルアップ | 提案を元にコードを改善。繰り返すことで確実に成長 |

**レイアウト:**
- 横並び（Desktop）/ 縦並び（Mobile）
- ステップ間に矢印（→）
- 各ステップに番号バッジ

### 4.5 CTA Section

**タイトル:**
```
今すぐ、コードレビューを体験しよう
```

**サブテキスト:**
```
無料プランで今すぐ始められます。クレジットカード不要。
```

**ボタン:**
- 無料で始める (Contained, Large, Primary)

**背景:**
- グラデーション（Hero と同系色）
- パターンまたは装飾要素

### 4.6 Footer

**コンテンツ:**
```
© 2024 CodeMentor AI. All rights reserved.
```

**リンク（将来追加）:**
- プライバシーポリシー
- 利用規約
- お問い合わせ

---

## 5. レスポンシブ対応

### ブレイクポイント

| サイズ | 幅 | MUI |
|--------|-----|-----|
| Mobile | < 600px | xs |
| Tablet | 600-900px | sm |
| Desktop | > 900px | md+ |

### セクション別対応

| セクション | Mobile | Tablet | Desktop |
|------------|--------|--------|---------|
| Header | ハンバーガーメニュー | 通常表示 | 通常表示 |
| Hero | 縦並び、小さいフォント | 縦並び | 横並び可 |
| Features | 1列 | 2列 | 3列 |
| How It Works | 縦並び | 縦並び | 横並び |
| CTA | フル幅ボタン | 中央配置 | 中央配置 |

---

## 6. ダークモード対応

### 切り替え方法

- Header にトグルボタン配置
- システム設定を初期値として検出
- LocalStorage に設定を保存

### カラー変更箇所

| 要素 | ライトモード | ダークモード |
|------|--------------|--------------|
| 背景 | #FAFAFA | #0F172A |
| カード | #FFFFFF | #1E293B |
| テキスト | #1F2937 | #F1F5F9 |
| ボーダー | #E5E7EB | #334155 |

---

## 7. コンポーネント構成

```
src/
├── app/
│   ├── page.tsx              # LP メインページ
│   ├── layout.tsx            # ルートレイアウト
│   └── providers.tsx         # MUI ThemeProvider
├── components/
│   └── landing/
│       ├── Header.tsx        # ヘッダー
│       ├── HeroSection.tsx   # ヒーローセクション
│       ├── FeaturesSection.tsx # 特徴セクション
│       ├── HowItWorksSection.tsx # 使い方セクション
│       ├── CTASection.tsx    # CTAセクション
│       └── Footer.tsx        # フッター
└── theme/
    └── theme.ts              # MUIテーマ設定
```

---

## 8. アニメーション

### スクロールアニメーション

| 要素 | アニメーション |
|------|--------------|
| Features カード | Fade In + Slide Up |
| How It Works | 順番に Fade In |
| CTA | Fade In |

### インタラクション

| 要素 | トリガー | 効果 |
|------|----------|------|
| ボタン | Hover | 背景色変化、scale(1.02) |
| カード | Hover | elevation上昇、translateY |
| リンク | Hover | 下線表示 |

---

## 9. SEO対策

### メタタグ

```html
<title>CodeMentor AI - AIコードレビューで効率的にプログラミング学習</title>
<meta name="description" content="AIがあなたのコードを24時間いつでもレビュー。改善点の指摘から修正例まで、独学でも確実にプログラミングスキルが身につきます。">
<meta name="keywords" content="プログラミング学習, コードレビュー, AI, 独学, エンジニア転職">
```

### OGP

```html
<meta property="og:title" content="CodeMentor AI">
<meta property="og:description" content="AIがあなたのコードをプロレベルに導く">
<meta property="og:type" content="website">
<meta property="og:url" content="https://codementor-ai.com">
<meta property="og:image" content="/og-image.png">
```

---

## 10. アクセシビリティ

| 要件 | 対応 |
|------|------|
| キーボード操作 | Tab キーでフォーカス移動可能 |
| スクリーンリーダー | 適切な aria-label 設定 |
| コントラスト比 | WCAG AA 準拠 (4.5:1 以上) |
| フォーカス表示 | 明確なフォーカスリング |
| 代替テキスト | 画像に alt 属性設定 |

