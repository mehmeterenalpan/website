"use client";
import { useEffect, useState } from "react";

export default function ViewCounter({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    async function run() {
      try {
        const res = await fetch(`/api/view?slug=${encodeURIComponent(slug)}`, { method: "POST" });
        const data = await res.json();
        setCount(data.count ?? 0);
      } catch {
        setCount(0);
      }
    }
    run();
  }, [slug]);

  return (
    <span className="inline-flex items-center gap-2 text-sm opacity-80">
      <span>Views:</span>
      <strong>{count ?? "…"}</strong>
    </span>
  );
}
