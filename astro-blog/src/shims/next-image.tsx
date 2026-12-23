import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string; priority?: boolean };

export default function Image({ priority, alt, ...props }: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt ?? ""} loading={priority ? "eager" : "lazy"} decoding="async" {...props} />;
}
