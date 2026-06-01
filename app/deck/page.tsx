import DeckPlayer from "@/components/DeckPlayer";

const totalSlides = 13;

function parseSlide(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const slideNumber = Number(raw || "1");

  if (!Number.isFinite(slideNumber)) return 0;
  return Math.max(0, Math.min(slideNumber - 1, totalSlides - 1));
}

export default async function DeckPage({
  searchParams,
}: {
  searchParams: Promise<{slide?: string | string[]}>;
}) {
  const params = await searchParams;
  return <DeckPlayer initialSlide={parseSlide(params.slide)} />;
}
