import { aset } from "@/lib/aset";

// Ilustrasi garis ala Notion. Latar putih gambar melebur di atas abu karena mix-blend-multiply.
export default function Ilustrasi({
  nama,
  alt = "",
  className = "",
  blend = true,
}: {
  nama: string;
  alt?: string;
  className?: string;
  blend?: boolean;
}) {
  const src = aset(nama);
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`select-none object-contain ${blend ? "mix-blend-multiply" : ""} ${className}`}
    />
  );
}
