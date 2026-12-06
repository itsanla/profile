import Icon from "./Icon";
import CvDrawer from "./CvDrawer";
import { aset } from "@/lib/aset";
import type { Content } from "@/lib/content";
import { PIL } from "@/lib/ui";
import type { Project } from "@/lib/types";

// Hero langit sore: judul tebal di tengah, satu tombol utama, lalu tumpukan jendela browser berisi tangkapan
// layar proyek yang menyembul dari tepi bawah (terpotong oleh section).

// posisi tiap jendela: belakang kiri, belakang kanan, depan tengah
const LETAK = [
  "left-[2%] top-10 w-[58%] -rotate-[7deg] sm:left-[6%] sm:w-[46%]",
  "right-[2%] top-4 w-[58%] rotate-[6deg] sm:right-[6%] sm:w-[46%]",
  "left-1/2 top-16 w-[86%] -translate-x-1/2 sm:top-20 sm:w-[60%]",
];

function Jendela({ p, className, delay }: { p: Project; className: string; delay: number }) {
  return (
    <div className={`absolute ${className}`}>
      <div className="naik rounded-[22px] bg-white/70 p-1.5 shadow-[0_30px_60px_-20px_rgb(90_40_10/0.45)] ring-1 ring-black/5 backdrop-blur-sm" style={{ animationDelay: `${delay}ms` }}>
        <div className="overflow-hidden rounded-[17px] bg-white ring-1 ring-black/10">
          <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff6159]" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="size-2.5 rounded-full bg-[#28c941]" />
            <span className="ml-3 hidden truncate rounded-md bg-krem px-3 py-0.5 text-xs text-abu sm:block">{p.title}</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={`Screenshot of ${p.title}`} className="aspect-[16/10] w-full object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

export default function Hero({ projects, content }: { projects: Project[]; content: Content }) {
  const { hero, contact, about } = content;
  const langit = aset("langit");
  const tumpuk = projects.filter((p) => p.image).slice(0, 3);
  // yang paling menonjol (proyek pertama) di depan, jadi digambar terakhir
  const urut = [tumpuk[1], tumpuk[2], tumpuk[0]].filter(Boolean) as Project[];

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#8ec3ea_0%,#cfe2ef_38%,#ffd9b8_72%,#ffc195_100%)] bg-cover bg-bottom"
      style={langit ? { backgroundImage: `url(${langit})` } : undefined}
    >
      <div className="mx-auto max-w-[1184px] px-5 pt-32 text-center sm:pt-40">
        <h1 className="mx-auto max-w-4xl whitespace-pre-line text-[44px] font-extrabold leading-[1] tracking-[-0.035em] text-[#1c140f] sm:text-[72px] lg:text-[84px]">
          {hero.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-7 text-[#2a1f18] sm:text-xl">
          {hero.subtitle}
        </p>
        <div className="mt-8 flex items-center justify-center gap-2.5">
          <CvDrawer cv={contact.cv} name={about.name} className="pegas inline-flex h-12 items-center gap-2 rounded-full border border-b-[3px] border-merek-tua bg-merek px-6 text-[17px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(178_58_11/0.7)] hover:bg-[#c8420d] active:translate-y-px active:border-b-2">
            {hero.cta} <Icon name="arrow" size={17} />
          </CvDrawer>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={`${PIL} pegas grid size-12 place-items-center text-tinta hover:bg-krem`}>
            <Icon name="github" size={19} />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${PIL} pegas grid size-12 place-items-center text-tinta hover:bg-krem`}>
            <Icon name="linkedin" size={19} />
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-12 h-[230px] max-w-[1100px] sm:mt-16 sm:h-[380px] lg:h-[430px]" aria-hidden={urut.length === 0}>
        {urut.map((p, i) => (
          <Jendela key={p.slug} p={p} className={LETAK[i]} delay={150 + i * 120} />
        ))}
      </div>
    </section>
  );
}
