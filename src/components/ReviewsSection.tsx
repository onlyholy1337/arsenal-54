import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = siteConfig.reviews.length;

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(430, track.clientWidth * 0.85);
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
    setActiveIndex((prev) => Math.max(0, Math.min(total - 1, prev + dir)));
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / 410);
    setActiveIndex(Math.max(0, Math.min(total - 1, idx)));
  };

  return (
    <section id="reviews" className="bg-[#F4F3EF] text-[#0E0E10] py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="editorial-h2 text-[#0E0E10]">Что говорят клиенты</h2>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="display-num text-4xl sm:text-5xl font-semibold text-[#0E0E10]">
                  {siteConfig.reviewsSummary.twoGisRating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-[#E59819]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <div className="text-xs text-[#5C5E66] mt-0.5">
                    2ГИС · {siteConfig.reviewsSummary.twoGisReviewCount} отзывов ·{' '}
                    {siteConfig.reviewsSummary.twoGisStarsCount} оценка
                  </div>
                </div>
              </div>

              <div className="h-9 w-px bg-black/10 hidden sm:block" />

              <div>
                <div className="text-lg font-semibold text-[#0E0E10]">
                  {siteConfig.reviewsSummary.badge}
                </div>
                <div className="text-xs text-[#5C5E66]">
                  {siteConfig.reviewsSummary.subline}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <span className="text-xs font-medium text-[#5C5E66] tabular-nums mr-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Предыдущий отзыв"
              className="w-11 h-11 rounded-full border border-black/15 bg-white hover:border-[#0E0E10] text-[#0E0E10] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Следующий отзыв"
              className="w-11 h-11 rounded-full border border-black/15 bg-white hover:border-[#0E0E10] text-[#0E0E10] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <a
              href={siteConfig.reviewsSummary.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-4 rounded-full border border-black/15 bg-white hover:border-[#0E0E10] text-xs sm:text-sm font-medium text-[#0E0E10] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Все отзывы в 2ГИС</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5C5E66]" />
            </a>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2"
        >
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[400px] rounded-2xl bg-white border border-black/[0.06] p-7 flex flex-col justify-between gap-6 shadow-[0_8px_24px_rgba(14,14,16,0.03)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#E59819]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#5C5E66]">{review.platform}</span>
                </div>

                <div className="text-xs font-medium text-[var(--accent)]">
                  {review.car} · {review.service}
                </div>

                <p className="text-sm text-[#1C1D22] leading-relaxed">{review.text}</p>
              </div>

              <div className="pt-4 border-t border-black/[0.07] flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0E0E10]">{review.author}</span>
                <span className="text-[#5C5E66]">{review.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
