import Link from "next/link";
import { allWriteups } from "contentlayer/generated";

export default function WriteupsPage() {
  const posts = allWriteups
    .filter(p => p.published)
    .sort((a,b) => +new Date(b.date) - +new Date(a.date));

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Writeups</h1>
      <ul className="space-y-4">
        {posts.map(p => (
          <li key={p.slug}>
            <Link className="text-lg underline" href={`/writeups/${p.slug}`}>{p.title}</Link>
            <div className="text-sm opacity-70">{new Date(p.date).toLocaleDateString('tr-TR')} · {p.ctf} / {p.challenge}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
