# segv0-site

Minimal, mrd0x benzeri mimariye sahip; Next.js (App Router) + Contentlayer + Tailwind + Upstash sayfa görüntülenme sayaçlı blog.

## Kurulum

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Üretim (Vercel)

1. Reponuzu Vercel'e bağlayın.
2. **Environment Variables**: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `SITE_URL`, `SITE_NAME`
3. Build komutu: `pnpm build`

## İçerik ekleme

- Blog yazıları: `content/blog/*.mdx`
- Writeups: `content/writeups/*.mdx`

Frontmatter alanları örnek dosyalarda mevcut.

## RSS
- `/feed.xml` App Router route olarak eklidir.

## Görüntülenme Sayacı
- Upstash opsiyonel; env yoksa sayaç 0 döner ve hata vermez.
