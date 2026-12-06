// Tombol gaya v2: sudut 8 px, tanpa bayangan. primary = oranye merek, soft = oranye muda, ghost = putih bergaris.
const BASE =
  "pegas inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-[15px] font-medium";
const VARIANT = {
  primary: "bg-merek text-white hover:bg-merek-tua",
  soft: "bg-merek-muda text-merek-tua hover:bg-[#ffdcc8]",
  ghost: "border border-black/10 bg-white text-tinta hover:bg-krem",
} as const;

export function btn(variant: keyof typeof VARIANT = "primary", extra = "") {
  return `${BASE} ${VARIANT[variant]} ${extra}`.trim();
}

// Pil putih timbul untuk navbar dan tombol ikon di hero.
export const PIL =
  "rounded-full border border-black/10 bg-white shadow-[inset_0_-2px_0_rgb(0_0_0/0.06),0_8px_20px_-8px_rgb(60_30_10/0.25)]";
