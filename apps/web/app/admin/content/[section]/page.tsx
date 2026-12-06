import { notFound } from "next/navigation";
import SectionEditor from "@/components/admin/SectionEditor";
import { SECTION_SCHEMAS, schemaFor } from "@/lib/admin-schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTION_SCHEMAS.map((s) => ({ section: s.key }));
}

export default async function ContentSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!schemaFor(section)) notFound();
  return <SectionEditor section={section} />;
}
