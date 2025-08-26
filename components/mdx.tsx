"use client";
import * as React from "react";
import { useMDXComponent } from "next-contentlayer/hooks";

const components = {
  // add custom components if needed
};

export function Mdx({ code }: { code: string }) {
  const Component = useMDXComponent(code);
  return (
    <div className="prose prose-invert max-w-none">
      <Component components={components as any} />
    </div>
  );
}
