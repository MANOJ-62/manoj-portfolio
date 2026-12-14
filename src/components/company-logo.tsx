"use client";

import Image from "next/image";
import { useState } from "react";

function LogoImage({ src, variant }: { src: string; variant: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      className={`company-logo company-logo--${variant}`}
      src={src}
      alt=""
      width={120}
      height={40}
      onError={() => setFailed(true)}
    />
  );
}

export function CompanyLogo({
  src,
  darkSrc,
}: {
  src: string;
  darkSrc?: string;
}) {
  return (
    <div className="company-logo-slot">
      <LogoImage src={src} variant={darkSrc ? "light" : "both"} />
      {darkSrc && <LogoImage src={darkSrc} variant="dark" />}
    </div>
  );
}
