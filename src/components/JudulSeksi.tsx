export default function JudulSeksi({
  nomor,
  judul,
  keterangan,
}: {
  nomor: string;
  judul: string;
  keterangan: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <div className="flex items-baseline gap-2.5">
        <span className="text-xs font-semibold tabular-nums text-neutral-300 dark:text-neutral-600">
          {nomor}
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-2xl">
          {judul}
        </h2>
      </div>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
        {keterangan}
      </p>
    </div>
  );
}
