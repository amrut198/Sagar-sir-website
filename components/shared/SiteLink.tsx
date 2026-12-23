"use client";

import NextLink from "next/link";
import { type ComponentProps, useState } from "react";

// The blog is built by Astro and the text files are plain files, so the Next router has no page data for them.
const outsideNext = /^\/(blogs(\/|$|#|\?)|[\w-]+\.(xml|txt)$)/;

/** Loads the next page's data when the visitor points at or touches the link. next/link alone does it for every link on the screen. */
export default function SiteLink({ href, onPointerEnter, onFocus, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const [near, setNear] = useState(false);
  if (outsideNext.test(href)) return <a href={href} onPointerEnter={onPointerEnter} onFocus={onFocus} {...rest} />;
  return (
    <NextLink
      href={href}
      prefetch={near ? null : false}
      onPointerEnter={(e) => { setNear(true); onPointerEnter?.(e); }}
      onFocus={(e) => { setNear(true); onFocus?.(e); }}
      {...rest}
    />
  );
}
