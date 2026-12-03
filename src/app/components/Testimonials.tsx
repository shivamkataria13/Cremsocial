import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Star } from "lucide-react";

// Live reviews from Cremsocial's Google Business Profile, via the Places API (New).
// Set both in Vercel (Project → Settings → Environment Variables) and redeploy:
//   VITE_GOOGLE_PLACES_API_KEY  a browser key restricted to cremsocial.com and the Places API (New)
//   VITE_GOOGLE_PLACE_ID        the profile's Place ID
const API_KEY = import.meta.env.VITE_GOOGLE_PLACES_API_KEY as string | undefined;
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID as string | undefined;
const CACHE_KEY = "google-reviews-v1";
const CACHE_MS = 24 * 60 * 60 * 1000; // one API call per visitor per day

type Review = {
  rating: number;
  publishTime: string;
  text?: { text: string };
  originalText?: { text: string };
  authorAttribution: { displayName: string; uri?: string; photoUri?: string };
};
type Place = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: Review[] };

const MAPS_FALLBACK = "https://www.google.com/maps/search/?api=1&query=Cremsocial+Brampton";
const writeReviewUrl = PLACE_ID
  ? `https://search.google.com/local/writereview?placeid=${PLACE_ID}`
  : MAPS_FALLBACK;

async function loadPlace(): Promise<Place | null> {
  if (!API_KEY || !PLACE_ID) return null;
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.place;
  } catch {
    // ignore a corrupt cache entry
  }
  const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`, {
    headers: {
      "X-Goog-Api-Key": API_KEY,
      "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
    },
  });
  if (!res.ok) return null;
  const place: Place = await res.json();
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), place }));
  } catch {
    // storage full or blocked: still show the reviews
  }
  return place;
}

function Stars({ rating, size = "w-4 h-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`} role="img">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${size} ${i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const [place, setPlace] = useState<Place | null>(null);

  useEffect(() => {
    loadPlace().then(setPlace).catch(() => setPlace(null));
  }, []);

  const reviews = [...(place?.reviews ?? [])].sort(
    (a, b) => new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime()
  );
  const profileUrl = place?.googleMapsUri || MAPS_FALLBACK;

  return (
    <section className="relative py-24 px-6" id="reviews">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl text-gray-900 tracking-tight mb-3"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
          >
            WHAT OUR CLIENTS{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
              SAY ON GOOGLE
            </span>
          </motion.h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Real reviews, pulled straight from our Google Business Profile.
          </p>
        </div>

        {place?.rating != null && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <span className="text-5xl text-gray-900" style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}>
              {place.rating.toFixed(1)}
            </span>
            <div className="text-center sm:text-left">
              <Stars rating={place.rating} size="w-5 h-5" />
              <p className="text-gray-600 text-sm mt-1">
                Based on {place.userRatingCount ?? 0} Google review{place.userRatingCount === 1 ? "" : "s"}
              </p>
            </div>
          </div>
        )}

        {reviews.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {reviews.map((r, i) => {
              const text = r.originalText?.text || r.text?.text || "";
              return (
                <motion.figure
                  key={`${r.authorAttribution.displayName}-${r.publishTime}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="rounded-3xl border border-indigo-100/70 bg-white/85 backdrop-blur-sm p-6 flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {r.authorAttribution.photoUri ? (
                      <img
                        src={r.authorAttribution.photoUri}
                        alt=""
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-sm font-bold">
                        {r.authorAttribution.displayName.charAt(0)}
                      </div>
                    )}
                    <figcaption>
                      <a
                        href={r.authorAttribution.uri || profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 hover:text-indigo-600"
                        style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
                      >
                        {r.authorAttribution.displayName}
                      </a>
                      <p className="text-gray-500 text-xs">
                        {new Date(r.publishTime).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}
                      </p>
                    </figcaption>
                  </div>
                  <Stars rating={r.rating} />
                  {text && <blockquote className="text-gray-700 text-sm leading-relaxed mt-3 line-clamp-6">{text}</blockquote>}
                </motion.figure>
              );
            })}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/30"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
          >
            <Star className="w-4 h-4" />
            LEAVE A REVIEW ON GOOGLE
          </a>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-indigo-600 text-indigo-700 bg-white hover:bg-indigo-50 transition-colors"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
          >
            SEE ALL REVIEWS ON GOOGLE
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 text-indigo-700 hover:text-indigo-900"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
          >
            SKIP THE BS, GET MY FREE AUDIT
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {reviews.length > 0 && <p className="text-center text-gray-400 text-xs mt-6">Reviews from Google</p>}
      </div>
    </section>
  );
}
