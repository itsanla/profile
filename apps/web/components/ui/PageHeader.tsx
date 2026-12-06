import Ilustrasi from "./Ilustrasi";

// Header halaman v2: ilustrasi kecil, label abu, judul bold, garis bawah tipis.
export default function PageHeader({
  label,
  title,
  sub,
  ilus,
}: {
  label: string;
  title: React.ReactNode;
  sub?: string;
  /** URL ilustrasi */
  ilus?: string;
}) {
  return (
    <header className="flex items-center gap-6 border-b border-black/10 pb-8">
      {ilus && (
        <div className="hidden shrink-0 rounded-2xl bg-krem p-3 sm:block">
          <Ilustrasi src={ilus} className="h-28 w-auto" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm text-navy">{label}</p>
        <h1 className="mt-1 text-[36px] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[48px]">{title}</h1>
        {sub && <p className="mt-3 max-w-2xl text-lg leading-7 text-abu">{sub}</p>}
      </div>
    </header>
  );
}
