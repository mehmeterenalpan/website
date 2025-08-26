import { NextResponse } from "next/server";
import { allBlogs, allWriteups } from "contentlayer/generated";

const site = process.env.SITE_URL || "https://segv0.pw";

export async function GET() {
  const items = [
    ...allBlogs.filter(p=>p.published),
    ...allWriteups.filter(p=>p.published),
  ].sort((a:any,b:any)=> +new Date(b.date)-+new Date(a.date));

  const xmlItems = items.map((p:any)=>`
    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${site}${p.url}</link>
      <guid>${site}${p.url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description><![CDATA[${p.description ?? ""}]]></description>
    </item>
  `).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0"><channel>
    <title>segv0</title>
    <link>${site}</link>
    <description>CTF & cybersecurity</description>
    ${xmlItems}
  </channel></rss>`;

  return new NextResponse(xml, { headers: { "Content-Type": "application/rss+xml" } });
}
