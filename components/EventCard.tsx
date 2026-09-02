import Link from "next/link";

type EventCardProps = {
  category: string;
  title: string;
  date: string;
  location: string;
  imageLabel: string;
};

export default function EventCard({
  category,
  title,
  date,
  location,
  imageLabel,
}: EventCardProps) {
  return (
    <article className="group overflow-hidden bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center border border-[#FFD400]/50">
              <span className="text-lg text-[#FFD400]">+</span>
            </div>

            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
              {imageLabel}
            </p>
          </div>
        </div>

        <div className="absolute left-4 top-4 bg-[#FFD400] px-3 py-1.5">
          <span className="text-[10px] font-black uppercase tracking-wide text-black">
            {category}
          </span>
        </div>
      </div>

      <div className="border border-t-0 border-black/10 p-5">
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-black/45">
              {date}
            </p>

            <h3 className="mt-2 text-xl font-black uppercase leading-tight tracking-tight text-black">
              {title}
            </h3>
          </div>

          <p className="text-sm text-black/55">{location}</p>

          <Link
            href="/events"
            className="mt-2 inline-flex w-fit items-center gap-3 text-xs font-black uppercase tracking-wide text-black transition-colors group-hover:text-[#C5A300]"
          >
            View Event
            <span className="text-[#FFD400]">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}