# Snow Memory LP

「思い出を、雪と立体で刻む。」をテーマにした、Next.js製のスノボー思い出サイトです。  
トップページ（`/`）と旅行詳細ページ（`/trips/[slug]`）の2階層で構成されています。

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Leaflet + OpenStreetMap
- Pexels API (server-side proxy)

## セットアップ

```bash
npm install
cp .env.example .env.local
# .env.local に PEXELS_API_KEY を設定
npm run dev
```

本番ビルド確認:

```bash
npm run build
npm start
```

## 環境変数

`.env.local` に以下を設定します。

```bash
PEXELS_API_KEY=your_pexels_api_key_here
```

- APIキーは **サーバー側のみ** で参照します。
- クライアントにキーは露出しません。

## データ管理（DBなし）

旅行データは `src/data/trips.ts` に集約しています。

- 並び順: `dateStart` の降順
- slug: 英数字とハイフンのみ
- `location` は全件入力済み

### 旅行を追加する手順

1. `src/data/trips.ts` に1件追加
2. `slug` を一意な英数字ハイフンで設定
3. `stockQuery` を追加（英語推奨）
4. `public/photos/{slug}/` を作成し写真を配置

## ローカル写真の差し替えルール

以下の命名を使います。

- `public/photos/{slug}/cover.jpg`
- `public/photos/{slug}/01.jpg`
- `public/photos/{slug}/02.jpg`
- `public/photos/{slug}/03.jpg`

実装は「ローカル写真優先」で表示し、足りない分だけPexelsを補完します。

## Pexels API 連携

- Route Handler: `app/api/stock/route.ts`
- Endpoint: `GET /api/stock?q=...&perPage=...`
- キャッシュ: `revalidate: 86400`（1日）
- `q` 未指定時は `400`

### 返却形式

```json
{
  "photos": [
    {
      "id": 123,
      "srcLarge": "...",
      "srcMedium": "...",
      "alt": "...",
      "photographer": "...",
      "photographerUrl": "...",
      "pexelsUrl": "..."
    }
  ]
}
```

## クレジット表示ポリシー

ストック写真にはUI上で以下の表記を行います。

- `Photo by {photographer} / Pexels`
- 撮影者ページまたはPexelsページへのリンク

## アクセシビリティ

- WCAG AAを意識したコントラスト
- `focus-visible` の明確なフォーカスリング
- `prefers-reduced-motion` 対応
- Snow FX の手動ON/OFFトグル

## ディレクトリ概要

```text
app/
  page.tsx
  trips/[slug]/page.tsx
  api/stock/route.ts
src/
  components/
  data/trips.ts
  lib/
  styles/
public/
  photos/{slug}/
scripts/
  prefetch_stock_images.py
```

## Optional: ストック画像キャッシュのウォームアップ

```bash
python3 scripts/prefetch_stock_images.py --base-url http://localhost:3000 "snowboard friends japan" "ski resort japan"
```

## Python 仮想環境（.venv）

作成:

```bash
python3 -m venv .venv
```

有効化:

```bash
source .venv/bin/activate
```

無効化:

```bash
deactivate
```

`.venv/` は `.gitignore` 済みです。
