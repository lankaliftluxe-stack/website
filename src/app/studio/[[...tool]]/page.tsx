import { Suspense } from "react";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  return (
    <Suspense>
      <NextStudio config={config} />
    </Suspense>
  );
}
