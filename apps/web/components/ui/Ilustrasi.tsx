// Ilustrasi garis ala Notion. Latar putih gambar melebur di atas abu karena mix-blend-multiply.
// URL datang dari section konten `images`; kosong = tidak ditampilkan.
export default function Ilustrasi({
  src,
  alt = "",
  className = "",
  blend = true,
}: {
  src?: string | null;
  alt?: string;
  className?: string;
  blend?: boolean;
}) {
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
