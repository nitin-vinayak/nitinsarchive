"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Slideshow({
  images,
  interval = 3000,
}: {
  images: string[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <Image
      src={images[index]}
      alt=""
      width={500}
      height={500}
      priority
      className="h-auto w-full max-w-md"
    />
  );
}
