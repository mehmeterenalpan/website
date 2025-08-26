import { allBlogs } from "contentlayer/generated";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/mdx";
import ViewCounter from "@/components/view-counter";

export const generateStaticParams = () => allBlogs.map(p => ({ slug: p.slug }));

export function generateMetadata({ params }: any) {
  const post = allBlogs.find(p => p.slug === params.slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default function Post({ params }: { params: { slug: string } }) {
  const post = allBlogs.find(p => p.slug === params.slug);
  if (!post) return notFound();
  return (
    <article className="prose prose-invert mx-auto max-w-2xl px-4 py-12">
      <h1>{post.title}</h1>
      <p className="opacity-70">{new Date(post.date).toLocaleDateString('tr-TR')}</p>
      <ViewCounter slug={`/blog/${post.slug}`} />
      <Mdx code={post.body.code} />
      {post.tags?.length ? (
        <p className="mt-8">
          {post.tags.map(t => (
            <span key={t} className="mr-2 rounded bg-white/10 px-2 py-1 text-xs">{t}</span>
          ))}
        </p>
      ) : null}
    </article>
  );
}
