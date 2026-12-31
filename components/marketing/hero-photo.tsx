/**
 * Hero background: a ray-traced render of the neighbourhood around the SciFi
 * tower, in two versions of the same view. Night has the windows lit; day has
 * them off. The theme switch cross-fades between them (see .hero-photo in
 * globals.css), so turning the site to light really does switch the lights off.
 *
 * Files live in /public/images. Phones get portrait crops so the houses stay
 * large enough to read.
 */
export function HeroPhoto() {
  return (
    <div className="hero-photo" aria-hidden="true">
      <picture className="hero-night">
        <source media="(max-width: 640px)" srcSet="/images/hero-night-mobile.jpg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-night.jpg" alt="" width={2000} height={1250} decoding="async" />
        <span className="hero-tint hero-tint-night" />
        <span className="hero-tint hero-tint-night-warm" />
      </picture>
      <picture className="hero-day">
        <source media="(max-width: 640px)" srcSet="/images/hero-day-mobile.jpg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-day.jpg" alt="" width={2000} height={1250} decoding="async" />
        <span className="hero-tint hero-tint-day" />
      </picture>
      <div className="hero-photo-veil" />
    </div>
  );
}
