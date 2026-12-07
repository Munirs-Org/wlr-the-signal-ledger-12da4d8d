"use client";

import type React from "react";

/* A53: images GENERATED during the run by the image-generation capability
 * (R5) — provider, prompt, validation and moderation lineage live in the
 * AssetArtifact rows and s3_run.image_asset audits, never in this file. */

export function GeneratedImage_a53_home__product_grid_1(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset aspect-[4/3] overflow-hidden rounded-sm";
  return (
    <div data-a53-slot="a53-home__product-grid-1" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-home__product-grid-1.jpg" alt="High-voltage transmission towers at golden hour, wide horizon line, desaturated toward warm paper palette" />
    </div>
  );
}
export { GeneratedImage_a53_home__product_grid_1 as GeneratedImage_home__product_grid_1 };

export function GeneratedImage_a53_about__features_1(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset aspect-[4/3] overflow-hidden rounded-sm";
  return (
    <div data-a53-slot="a53-about__features-1" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-about__features-1.jpg" alt="Transmission towers at golden hour, wide horizon, desaturated toward warm paper" />
    </div>
  );
}
export { GeneratedImage_a53_about__features_1 as GeneratedImage_about__features_1 };

export function GeneratedImage_a53_about__features_3(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset aspect-[4/3] overflow-hidden rounded-sm";
  return (
    <div data-a53-slot="a53-about__features-3" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-about__features-3.jpg" alt="Metro transit platform with strong perspective horizon, cool light" />
    </div>
  );
}
export { GeneratedImage_a53_about__features_3 as GeneratedImage_about__features_3 };

function GeneratedAssetsDefault(props?: { className?: string; style?: React.CSSProperties; [key: string]: unknown }): React.ReactElement | null {
  return <GeneratedImage_a53_home__product_grid_1 {...props} />;
}
Object.assign(GeneratedAssetsDefault, {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_about__features_1,
  GeneratedImage_a53_about__features_3,
});
export default GeneratedAssetsDefault;

function ImportedGeneratedImage({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- deterministic bytes committed beside this file; no optimizer dependency
    <img src={src} alt={alt} decoding="async" className="h-full w-full object-cover" />
  );
}
