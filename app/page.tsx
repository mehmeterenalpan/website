import Link from "next/link";
import { allBlogs, allWriteups } from "contentlayer/generated";

export default function HomePage() {
  const blogs = allBlogs
    .filter(p => p.published)
    .sort((a,b) => +new Date(b.date) - +new Date(a.date))
    .slice(0,5);

  const writeups = allWriteups
    .filter(p => p.published)
    .sort((a,b) => +new Date(b.date) - +new Date(a.date))
    .slice(0,5);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 space-y-12">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Merhaba, ben segv0</h1>
        <p className="opacity-80">CTF write-up ve siber güvenlik notlarımı burada paylaşıyorum.</p>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold">Son Blog Yazıları</h2>
          <Link href="/blog">Tüm blog</Link>
        </div>
        <ul className="space-y-3">
          {blogs.map(p => (
            <li key={p.slug}>
              <Link className="text-lg underline" href={`/blog/${p.slug}`}>{p.title}</Link>
              <div className="text-sm opacity-70">{new Date(p.date).toLocaleDateString('tr-TR')} · {p.description}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold">CTF Writeups</h2>
          <Link href="/writeups">Tüm writeups</Link>
        </div>
        <ul className="space-y-3">
          {writeups.map(p => (
            <li key={p.slug}>
              <Link className="text-lg underline" href={`/writeups/${p.slug}`}>{p.title}</Link>
              <div className="text-sm opacity-70">{new Date(p.date).toLocaleDateString('tr-TR')} · {p.ctf} / {p.challenge}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
