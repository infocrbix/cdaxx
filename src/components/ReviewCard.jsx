import { Star } from "lucide-react";

export default function ReviewCard({ t }) {
  return (
    <figure className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
      {t.videoEmbedUrl && (
        <div className="aspect-video mb-4 overflow-hidden rounded-lg">
          <iframe
            src={t.videoEmbedUrl}
            title={`${t.name} video review`}
            className="w-full h-full"
            loading="lazy"
            allowFullScreen
          />
        </div>
      )}
      {t.videoSrc && !t.videoEmbedUrl && (
        <video src={t.videoSrc} controls preload="metadata" className="w-full rounded-lg mb-4" />
      )}
      {t.rating > 0 && (
        <div className="flex text-yellow-400 mb-3" aria-label={`${t.rating} out of 5 stars`}>
          {Array.from({ length: t.rating }).map((_, s) => (
            <Star key={s} className="w-4 h-4 fill-current" aria-hidden="true" />
          ))}
        </div>
      )}
      {t.quote && <blockquote className="text-gray-700 mb-4 flex-1">&ldquo;{t.quote}&rdquo;</blockquote>}
      <figcaption className="text-sm">
        <span className="font-semibold text-gray-900">{t.name}</span>
        {t.course && <span className="text-gray-500">, {t.course}</span>}
      </figcaption>
    </figure>
  );
}
