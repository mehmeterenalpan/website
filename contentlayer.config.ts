import { defineDocumentType, makeSource } from "contentlayer/source-files";
import rehypeSlug from "rehype-slug";
// @ts-ignore
import rehypeAutolinkHeadings from "rehype-autolink-headings";
// @ts-ignore
import rehypePrettyCode from "rehype-pretty-code";
// @ts-ignore
import remarkGfm from "remark-gfm";

const computed = {
  slug: {
    type: "string",
    resolve: (doc: any) =>
      doc._raw.flattenedPath
        .replace(/^blog\//, "")
        .replace(/^writeups\//, ""),
  },
  url: {
    type: "string",
    resolve: (doc: any) => {
      const base = doc._raw.sourceFileDir.split("/")[0];
      const rest = doc._raw.flattenedPath.split("/").slice(1).join("/");
      return `/${base}/${rest}`;
    },
  },
};

export const Blog = defineDocumentType(() => ({
  name: "Blog",
  filePathPattern: `blog/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    description: { type: "string", required: true },
    date: { type: "date", required: true },
    tags: { type: "list", of: { type: "string" } },
    published: { type: "boolean", default: true },
  },
  computedFields: computed,
}));

export const Writeup = defineDocumentType(() => ({
  name: "Writeup",
  filePathPattern: `writeups/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    ctf: { type: "string", required: true },
    challenge: { type: "string", required: true },
    date: { type: "date", required: true },
    difficulty: { type: "string" },
    tags: { type: "list", of: { type: "string" } },
    published: { type: "boolean", default: true },
  },
  computedFields: computed,
}));

export default makeSource({
  contentDirPath: "content",
  documentTypes: [Blog, Writeup],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "append" }],
      [rehypePrettyCode, { theme: "github-dark" }],
    ],
  },
});
