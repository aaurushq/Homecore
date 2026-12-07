import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { formatINR, TESTIMONIALS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'NEW LAUNCH Â· ZERO OIL SERIES',
    title: 'Triply Honey Comb Cookware',
    subtitle: 'Stainless steel strength meets effortless zero-oil non-stick cooking.',
    cta: 'Shop Best Sellers',
    to: '/collections/honeycomb',
    image: '/images/hero-cookware.webp',
  },
  {
    id: 'slide-2',
    eyebrow: 'FESTIVE SALE LIVE Â· SAVE UPTO 60%',
    title: 'Must-Have Combos For Every Home',
    subtitle: 'Upgrade your kitchen with 3-Pc & 5-Pc Triply Honey Comb Sets.',
    cta: 'Shop Super Saver Combos',
    to: '/collections/super-combos',
    image: '/images/prod-combo-set.webp',
  },
  {
    id: 'slide-3',
    eyebrow: '100% PFOA & PTFE FREE',
    title: 'Healthy Cooking Starts Here',
    subtitle: 'Laser-etched 18/8 surgical stainless steel Â· Works on Gas & Induction.',
    cta: 'Explore All Cookware',
    to: '/shop',
    image: '/images/hero-zero-oil.webp',
  },
];

const FEATURED_SIZES = [
  { id: '20', label: '20cm | 1.2 L | 1-2', basePrice: 2299, baseMrp: 4000 },
  { id: '22', label: '22cm | 1.4 L | 3-4', basePrice: 2499, baseMrp: 4300 },
  { id: '24', label: '24cm | 1.7 L | 4-5', basePrice: 2699, baseMrp: 4700 },
  { id: '26', label: '26cm | 2.2 L | 6-7', basePrice: 2999, baseMrp: 5200 },
  { id: 'combo', label: '20CM+24CM ( MOST SELLING COMBO )', basePrice: 4499, baseMrp: 8200 },
];

const LID_OPTIONS = [
  { id: 'none', label: 'Without Lid', add: 0 },
  { id: 'glass', label: 'Toughened Glass Lid', add: 200 },
  { id: 'steel', label: 'Stainless Steel Lid', add: 200 },
];

export const HomePage: React.FC = () => {
  const { addToCart, products } = useStore();
  const navigate = useNavigate();

  const [heroIdx, setHeroIdx] = useState(0);
  const [comparePct, setComparePct] = useState(50);
  const [featSizeIdx, setFeatSizeIdx] = useState(0);
  const [featLidIdx, setFeatLidIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Live countdown timer (3 days, 14 hrs, 28 mins, 45 secs rolling)
  const [secondsLeft, setSecondsLeft] = useState(3 * 86400 + 14 * 3600 + 28 * 60 + 45);

  useEffect(() => {
    const t = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 3 * 86400));
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const bestSellers = products.filter((p) =>
    ['hc-super-cuker', 'hc-honeycomb-kadai', 'hc-honeycomb-frypan', 'hc-roti-tawa'].includes(p.id)
  );
  const triplyRange = products.filter((p) =>
    ['hc-triply-kadai', 'hc-triply-frypan', 'hc-triply-tasra', 'hc-tea-sauce-pan'].includes(p.id)
  );
  const comboRange = products.filter((p) =>
    ['hc-combo-3pc', 'hc-combo-triply-free-tea', 'hc-combo-5pc', 'hc-biryani-casserole'].includes(
      p.id
    )
  );

  const selectedSize = FEATURED_SIZES[featSizeIdx];
  const selectedLid = LID_OPTIONS[featLidIdx];
  const featPrice = selectedSize.basePrice + selectedLid.add;
  const featMrp = selectedSize.baseMrp + selectedLid.add;

  const currentHero = HERO_SLIDES[heroIdx];
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="bg-white text-[#171717]">
      {/* 1. SLIDESHOW (Rounded full-bleed banner matching Zoraware) */}
      <section className="px-3 sm:px-6 lg:px-8 pt-4 pb-10">
        <div className="max-w-[1440px] mx-auto relative rounded-3xl overflow-hidden bg-[#171717] min-h-[420px] sm:min-h-[540px] lg:min-h-[620px] flex items-end sm:items-center">
          <img
            src={currentHero.image}
            alt={currentHero.title}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/80 via-black/45 to-transparent" />

          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-2xl text-white space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDDBF]">
              {currentHero.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-none">
              {currentHero.title}
            </h1>
            <p className="text-sm sm:text-base text-white/85 max-w-lg">{currentHero.subtitle}</p>
            <div className="pt-2">
              <Link
                to={currentHero.to}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#171717] hover:bg-neutral-200 text-sm font-semibold transition"
              >
                <span>{currentHero.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Controls */}
          <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setHeroIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  heroIdx === idx ? 'w-7 bg-white' : 'w-2 bg-white/45'
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setHeroIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="ml-2 w-9 h-9 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setHeroIdx((p) => (p + 1) % HERO_SLIDES.length)}
              className="w-9 h-9 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. EXCLUSIVE RANGE OF BEST SELLERS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#171717]">
            Exclusive Range of Best Sellers
          </h2>
          <Link
            to="/shop"
            className="text-sm font-semibold underline underline-offset-4 hover:text-neutral-500 shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 3. FULL-WIDTH ROUNDED CULINARY SHOWCASE (matching Zoraware video_QMPj6b) */}
      <section className="px-3 sm:px-6 lg:px-8 py-6">
        <div className="max-w-[1440px] mx-auto relative rounded-3xl overflow-hidden bg-[#171717] h-[300px] sm:h-[440px] lg:h-[520px] flex items-center justify-center text-center">
          <img
            src="/images/hero-zero-oil.webp"
            alt="Zero Oil Cooking Showcase"
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative z-10 px-6 max-w-xl text-white space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5 text-[#FCD34D]" /> Zero Oil Cooking Experience
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Pure Taste. Effortless Release.
            </h2>
            <Link
              to="/collections/honeycomb"
              className="inline-block px-7 py-3 rounded-full bg-white text-[#171717] text-sm font-semibold hover:bg-neutral-200 transition"
            >
              Explore Honey Comb
            </Link>
          </div>
        </div>
      </section>

      {/* 4. EXCLUSIVE TRIPLY STEEL RANGE */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#171717]">
            Exclusive Triply Steel Range
          </h2>
          <Link
            to="/collections/triply"
            className="text-sm font-semibold underline underline-offset-4 hover:text-neutral-500 shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {triplyRange.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 5. MUST HAVE COMBO FOR EVERY HOME - SAVE UPTO 60% */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-sm font-medium text-neutral-500 mb-1">
              Must have combo for every home
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#171717]">SAVE UPTO 60%</h2>
          </div>
          <Link
            to="/collections/super-combos"
            className="text-sm font-semibold underline underline-offset-4 hover:text-neutral-500 shrink-0"
          >
            View all combos
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {comboRange.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE IMAGE COMPARISON SLIDER */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="mb-8 space-y-2 max-w-3xl">
          <p className="text-base font-medium text-neutral-600">Made in India, Made for world</p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase italic leading-tight">
            INDIA&apos;S LEADING HONEY COMB STAINLESS STEEL COOKWARE BRAND
          </h2>
        </div>

        <div className="relative rounded-3xl overflow-hidden bg-[#FAFAFA] h-[340px] sm:h-[500px] lg:h-[600px] select-none border border-neutral-200">
          {/* Base Image (Right Side: Honey Comb) */}
          <img
            src="/images/prod-honeycomb-kadai.webp"
            alt="Homecores Honey Comb Surface"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute top-5 right-5 z-10 px-3.5 py-1.5 rounded-full bg-black/75 text-white text-xs font-bold">
            HexaPro Honey Comb
          </span>

          {/* Clipped Left Image (Triply Mirror Steel) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - comparePct}% 0 0)` }}
          >
            <img
              src="/images/prod-sauce-pan.webp"
              alt="Homecores Triply Stainless Steel"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-5 left-5 z-10 px-3.5 py-1.5 rounded-full bg-white text-[#171717] text-xs font-bold shadow">
              Triply Stainless Steel
            </span>
          </div>

          {/* Vertical Divider + Handle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
            style={{ left: `${comparePct}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#171717] shadow-xl flex items-center justify-center border border-neutral-200">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
          </div>

          <input
            type="range"
            min={10}
            max={90}
            value={comparePct}
            onChange={(e) => setComparePct(Number(e.target.value))}
            aria-label="Compare Triply and Honey Comb cookware"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />
        </div>
      </section>

      {/* 7. SCROLLING TEXT MARQUEE */}
      <section className="border-y border-neutral-200 py-5 overflow-hidden bg-white">
        <div className="animate-marquee text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 pr-12">
              <span>Lowest Price Guaranteed</span>
              <span className="text-[#E11D48]">â€¢</span>
              <span>Free shipping and returns</span>
              <span className="text-[#E11D48]">â€¢</span>
              <span>By Air 3-Day Delivery</span>
              <span className="text-[#E11D48]">â€¢</span>
              <span>Same Day Dispatch</span>
              <span className="text-[#E11D48]">â€¢</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FEATURED PRODUCT SPOTLIGHT ON HOMEPAGE (matching Zoraware Triply Honey Comb Fry Pan configurator) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 rounded-3xl bg-[#FAFAFA] overflow-hidden aspect-square">
            <img
              src="/images/prod-honeycomb-frypan.webp"
              alt="Triply Honey Comb Fry Pan"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5 lg:pt-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Vendor: HOMECORES
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#171717]">
              Triply Honey Comb Fry Pan
            </h2>

            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <span className="text-sm font-bold">4.58</span>
              <span className="text-xs text-neutral-500">172 total reviews</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-[#E11D48]">
                {formatINR(featPrice)}
              </span>
              <span className="text-base text-neutral-400 line-through">
                {formatINR(featMrp)}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E11D48] text-white text-xs font-bold">
                Save {Math.round(((featMrp - featPrice) / featMrp) * 100)}%
              </span>
            </div>

            <p className="text-xs font-bold text-[#E11D48] bg-[#FFF1F2] px-3.5 py-2 rounded-xl w-fit">
              Hurry, only 1 item left in stock!
            </p>

            {/* Size Pills */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-neutral-700">
                Size: <span className="font-normal">{selectedSize.label}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {FEATURED_SIZES.map((sz, i) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setFeatSizeIdx(i)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                      featSizeIdx === i
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white border-neutral-300 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Lid Option Pills */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-neutral-700">
                Lid Option: <span className="font-normal">{selectedLid.label}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {LID_OPTIONS.map((lid, i) => (
                  <button
                    key={lid.id}
                    type="button"
                    onClick={() => setFeatLidIdx(i)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                      featLidIdx === i
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white border-neutral-300 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {lid.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart('hc-honeycomb-frypan', undefined, 1, true)}
                className="flex-1 py-4 px-7 rounded-full bg-[#171717] hover:bg-neutral-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to cart â€” {formatINR(featPrice)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart('hc-honeycomb-frypan', undefined, 1, false);
                  navigate('/checkout');
                }}
                className="py-4 px-8 rounded-full border-2 border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white text-sm font-semibold transition"
              >
                Buy it now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. COLLAGE SECTION: RECOMMENDED BY TOP CHEF OF INDIA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="max-w-3xl space-y-4 mb-10">
          <h2 className="text-3xl sm:text-5xl font-bold">
            Recommended By Top Chef of <em className="font-extrabold">INDIA</em>
          </h2>
          <div className="space-y-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
            <p>
              <strong className="text-[#171717]">Inner Layer:</strong> Made from food-grade 18/8
              stainless steel, ensuring a rust-free and healthy cooking surface.
            </p>
            <p>
              <strong className="text-[#171717]">Middle Layer:</strong> An encapsulated aluminum core
              that provides consistent heat distribution, reducing cooking time and preventing food
              from burning.
            </p>
            <p>
              <strong className="text-[#171717]">Outer Layer:</strong> Crafted from AISI 430
              magnetic stainless steel, making the cookware compatible with induction cooktops.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="space-y-6 lg:space-y-8">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#FAFAFA]">
              <img
                src="/images/hero-zero-oil.webp"
                alt="Zero Oil Cooking"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <p className="text-white text-xl font-bold">Zero Oil Cooking</p>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#FAFAFA]">
              <img
                src="/images/prod-honeycomb-kadai.webp"
                alt="Honey Comb Laser Grid"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:space-y-8 md:mt-12">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#FAFAFA]">
              <img
                src="/images/hero-cookware.webp"
                alt="Well Day Spend with Homecores TRIPLY"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <p className="text-white text-xl font-bold">Well Day Spend with Homecores&apos;s TRIPLY</p>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#FAFAFA]">
              <img
                src="/images/prod-pressure-cooker.webp"
                alt="Super Cuker Triply Pressure Cooker"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. COUNTDOWN TIMER BANNER (matching Zoraware countdown-timer) */}
      <section className="px-3 sm:px-6 lg:px-8 py-6">
        <div className="max-w-[1440px] mx-auto relative rounded-3xl overflow-hidden bg-[#171717] min-h-[380px] sm:min-h-[480px] flex items-center justify-center text-center text-white">
          <img
            src="/images/prod-combo-set.webp"
            alt="Festive Offer"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 px-6 py-12 space-y-6 max-w-2xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              BUY ANY PRODUCT &amp; GET WOODEN SPATULA FREE
            </h2>

            <div className="flex items-center justify-center gap-4 sm:gap-7">
              {[
                { val: String(days).padStart(2, '0'), lbl: 'Days' },
                { val: String(hours).padStart(2, '0'), lbl: 'Hours' },
                { val: String(mins).padStart(2, '0'), lbl: 'Mins' },
                { val: String(secs).padStart(2, '0'), lbl: 'Secs' },
              ].map((u) => (
                <div key={u.lbl} className="min-w-[60px]">
                  <div className="text-3xl sm:text-5xl font-extrabold text-[#FCD34D] tabular-nums">
                    {u.val}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-white/75 mt-1">{u.lbl}</div>
                </div>
              ))}
            </div>

            <div>
              <Link
                to="/shop"
                className="inline-block px-8 py-3.5 rounded-full bg-white text-[#171717] text-sm font-semibold hover:bg-neutral-200 transition"
              >
                Discover sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. RICH TEXT: FOR DECADES THE COOKWARE INDUSTRY LACKED INNOVATION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
          For decades the cookware industry lacked innovation. Homecores changed all that.
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          That&apos;s why we decided to reinvent premium cookware. Homecores&apos;s Honey Comb
          cookware brings together the performance of stainless steel, the durability and the
          convenience of nonstick. The result is cookware that performs to Michelin chef standards,
          with the cleanup convenience you need at home. Now you can unleash your potential in the
          kitchen without limits.
        </p>
        <div className="pt-2">
          <Link
            to="/shop"
            className="inline-block px-8 py-3.5 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-neutral-800 transition"
          >
            Explore Now
          </Link>
        </div>
      </section>

      {/* 12. TESTIMONIALS BANNER (Full-width dark rounded quote slider) */}
      <section className="px-3 sm:px-6 lg:px-8 py-4">
        <div className="max-w-[1440px] mx-auto relative rounded-3xl overflow-hidden bg-[#171717] min-h-[380px] sm:min-h-[460px] flex items-center justify-center text-center text-white">
          <img
            src="/images/hero-cookware.webp"
            alt="Customer Testimonials"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative z-10 px-6 py-12 max-w-3xl space-y-6">
            <div className="flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FCD34D] text-[#FCD34D]" />
              ))}
            </div>
            <blockquote className="text-xl sm:text-3xl font-medium leading-snug">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>
            <p className="text-sm font-semibold text-white/80">â€” {currentTestimonial.name}</p>

            <div className="flex items-center justify-center gap-2 pt-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTestimonialIdx(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    testimonialIdx === i ? 'w-7 bg-white' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. MORE THAN JUST COOKWARE - IT'S LEGACY */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-bold">More Than Just Cookware - It&apos;s Legacy</h2>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          With decades of expertise fueling our passion, we&apos;re not just providing kitchenware,
          we&apos;re sharing a legacy. From our robust R&amp;D team to our enviable laboratory and
          expansive sales support, we&apos;re a family dedicated to uplifting your culinary journey.
        </p>
        <div className="pt-2">
          <Link
            to="/about"
            className="inline-block px-8 py-3.5 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-neutral-800 transition"
          >
            Our Story
          </Link>
        </div>
      </section>

      {/* 14. SUBSCRIBE TO OUR NEWSLETTER */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-bold">Subscribe to Our Newsletter</h2>
        <p className="text-sm text-neutral-500">Be the first to know when we launch.</p>
        {newsletterDone ? (
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Subscribed! Use code HOMECORE15 for 15% OFF.</span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newsletterEmail.trim()) {
                setNewsletterDone(true);
                setNewsletterEmail('');
              }
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-full border border-neutral-300 text-sm focus:outline-none focus:border-[#171717]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#171717] hover:bg-neutral-800 text-white text-sm font-semibold transition"
            >
              Subscribe
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
