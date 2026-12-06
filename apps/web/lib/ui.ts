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
