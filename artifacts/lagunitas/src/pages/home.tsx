import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Menu, Search, Play } from "lucide-react";

export default function Home() {
  const { scrollYProgress } = useScroll();

  // Smooth the raw scroll for a buttery feel.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.6,
  });

  // 7 sections of 100vh each → keyframe stops at 0, 1/7, 2/7, ... 6/7, 1.
  // Section 1 (HERO):     0      → 0.143
  // Section 2 (INFO):     0.143  → 0.286
  // Section 3 (MOUTH):    0.286  → 0.429
  // Section 4 (INGRED):   0.429  → 0.571
  // Section 5 (YEAR):     0.571  → 0.714
  // Section 6 (RECIPES):  0.714  → 0.857
  // Section 7 (FOOTER):   0.857  → 1
  const stops = [0, 0.143, 0.286, 0.429, 0.571, 0.714, 0.857, 1];

  // Bottle horizontal position — viewport vw units.
  // Hero center, slide right in section 2, back center in section 3,
  // hold center through section 4, then drift away.
  const bottleX = useTransform(smooth, stops, [
    "0vw", // sec1 start: dead center
    "0vw", // sec1 end / sec2 start
    "28vw", // sec2 mid: right side
    "0vw", // sec3 mid: between MOUTH | FEELS
    "0vw", // sec4: center with splatters
    "0vw", // sec5 begin: fade out point
    "0vw",
    "0vw",
  ]);

  // Bottle vertical position — vh units.
  const bottleY = useTransform(smooth, stops, [
    "0vh", // sec1: center
    "10vh", // small sink as we leave hero
    "20vh", // sec2: lower-right corner area
    "0vh", // sec3: center between MOUTH/FEELS
    "0vh", // sec4: center with splatters
    "120vh", // sec5: completely off-screen so it doesn't ghost the lineup
    "120vh",
    "120vh",
  ]);

  const bottleScale = useTransform(smooth, stops, [
    1, 0.95, 0.85, 1.05, 1.0, 0.5, 0.4, 0.4,
  ]);

  // Fully invisible by section 5 (YEAR ROUND) so it doesn't overlap products.
  const bottleOpacity = useTransform(
    scrollYProgress,
    [0, 0.42, 0.5, 0.55, 1],
    [1, 1, 0.6, 0, 0],
  );

  const bottleRotate = useTransform(smooth, stops, [
    0, -2, 4, 0, -1, 8, 12, 12,
  ]);

  // Hero text fades when leaving section 1
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.12, 0.16], [1, 1, 0]);
  const heroBottomOpacity = useTransform(scrollYProgress, [0.05, 0.1, 0.15], [1, 0.6, 0]);

  // Section 2 elements appear
  const sec2Opacity = useTransform(scrollYProgress, [0.14, 0.18, 0.26, 0.28], [0, 1, 1, 0]);

  // Section 3 mouthfeels
  const mouthfeelsOpacity = useTransform(scrollYProgress, [0.28, 0.32, 0.4, 0.42], [0, 1, 1, 0]);

  // Section 4 ingredients
  const ingredientsOpacity = useTransform(scrollYProgress, [0.42, 0.46, 0.55, 0.57], [0, 1, 1, 0]);

  return (
    <div className="relative w-full bg-background">
      {/* OXBLOOD PAGE FRAME */}
      <div className="fixed inset-0 pointer-events-none z-[60] border-[14px] border-t-[20px] border-primary" />

      {/* Fixed Left Rail */}
      <div className="fixed left-0 top-0 bottom-0 w-[68px] flex flex-col items-center pt-9 gap-6 z-[55] pointer-events-none">
        <button className="pointer-events-auto p-2 hover:bg-black/5 rounded-full transition-colors">
          <Menu size={20} className="text-secondary" strokeWidth={2.4} />
        </button>
        <button className="pointer-events-auto p-2 hover:bg-black/5 rounded-full transition-colors">
          <Search size={20} className="text-secondary" strokeWidth={2.4} />
        </button>
        <div className="absolute top-0 bottom-6 right-0 w-px bg-secondary/30" />
      </div>

      {/* Top Navbar */}
      <div className="fixed top-7 left-[88px] right-7 flex justify-between items-start z-[55] pointer-events-none">
        <div className="flex flex-col items-start pointer-events-auto">
          <h1 className="font-serif font-extrabold text-primary text-[28px] tracking-tight leading-none distressed-text">
            LAGUNITAS
          </h1>
          <span className="font-sans text-primary text-[9px] uppercase tracking-[0.3em] font-bold mt-1">
            Brewing Co.
          </span>
        </div>
        <button className="pointer-events-auto bg-primary text-white font-sans font-bold uppercase tracking-[0.18em] text-[11px] px-6 py-3 rounded-none hover:bg-primary/90 transition-colors">
          Buy Beer
        </button>
      </div>

      {/* ✦ Floating Bottle — scroll-driven path through every section ✦ */}
      <motion.div
        className="fixed top-1/2 left-1/2 z-40 pointer-events-none"
        style={{
          x: bottleX,
          y: bottleY,
          scale: bottleScale,
          opacity: bottleOpacity,
          rotate: bottleRotate,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <img
          src="/bottle.png"
          alt="Lagunitas IPA"
          className="h-[78vh] w-auto object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]"
        />
      </motion.div>

      {/* ============================================================ */}
      {/* SECTION 1 — HERO */}
      {/* ============================================================ */}
      <section className="h-screen relative overflow-hidden pl-[68px]">
        <motion.div
          style={{ opacity: heroTextOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 mix-blend-multiply"
        >
          <h2 className="font-display text-[15vw] leading-[0.82] text-primary tracking-tight whitespace-nowrap distressed-text -mt-12">
            UNLIMITED
          </h2>
          <h2 className="font-display text-[15vw] leading-[0.82] text-primary tracking-tight whitespace-nowrap distressed-text">
            RELEASE&nbsp;IPA
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity: heroBottomOpacity }}
          className="absolute bottom-12 left-[100px] right-12 flex justify-between items-end z-30 pointer-events-none"
        >
          <div className="max-w-sm">
            <p className="font-serif italic text-primary text-base mb-1">Unlimited release</p>
            <h3 className="font-display text-5xl tracking-tight text-secondary distressed-text leading-[0.9]">
              INDIA
              <br />
              PALE ALE
            </h3>
          </div>
          <div className="border-l border-secondary/30 pl-7 py-2 flex gap-7">
            <div>
              <p className="font-serif font-bold text-3xl leading-none text-secondary">
                6.2<span className="text-base align-top">%</span>
              </p>
              <p className="text-[10px] uppercase tracking-[0.25em] font-bold mt-1.5 text-secondary">ABV</p>
            </div>
            <div>
              <p className="font-serif font-bold text-3xl leading-none text-secondary">51.1</p>
              <p className="text-[10px] uppercase tracking-[0.25em] font-bold mt-1.5 text-secondary">IBU</p>
            </div>
            <div>
              <p className="font-serif font-bold text-3xl leading-none text-secondary">1.059</p>
              <p className="text-[10px] uppercase tracking-[0.25em] font-bold mt-1.5 text-secondary">OG</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 — INFO (text left, bottle slides to the right) */}
      {/* ============================================================ */}
      <section className="h-screen relative pl-[100px] pr-12 flex items-center">
        <motion.div
          style={{ opacity: sec2Opacity }}
          className="max-w-md space-y-7 z-30"
        >
          <p className="font-serif italic text-primary text-sm">Unlimited release</p>
          <h3 className="font-display text-5xl tracking-tight text-secondary distressed-text leading-[0.9]">
            INDIA
            <br />
            PALE ALE
          </h3>
          <p className="font-serif text-[15px] leading-relaxed text-secondary/90">
            Lagunitas IPA was our first seasonal way back in 1995. The recipe was
            formulated with malt and hops working together to balance it all out
            on your &lsquo;buds so you can knock back more than one without wearing
            yourself out. Big on the aroma with a happy-sweet finish that&rsquo;ll
            leave you wantin&rsquo; another sip.
          </p>
          <button className="bg-secondary text-white font-sans font-bold uppercase tracking-[0.2em] text-[11px] px-7 py-3.5 hover:bg-secondary/85 transition-colors">
            Buy Now
          </button>
        </motion.div>

        {/* Stats card (right side) */}
        <motion.div
          style={{ opacity: sec2Opacity }}
          className="absolute top-1/2 -translate-y-1/2 right-12 w-[280px] border border-secondary/15 bg-background/90 p-6 space-y-5 z-30"
        >
          <StatRow label="ABV" value="6.2%" sub="Alcohol by Volume" />
          <hr className="border-secondary/15" />
          <StatRow label="IBU" value="51.1" sub="Int'l Bitterness Units" />
          <hr className="border-secondary/15" />
          <StatRow label="OG" value="1.059" sub="Original Gravity" />
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 — MOUTHFEELS (bottle splits the words) */}
      {/* ============================================================ */}
      <section className="h-screen relative pl-[68px] flex flex-col">
        <motion.div
          style={{ opacity: mouthfeelsOpacity }}
          className="relative w-full flex justify-between items-center mt-[18vh] px-4 mix-blend-multiply pointer-events-none"
        >
          <h2 className="font-display text-[18vw] text-primary leading-[0.85] distressed-text tracking-tight">
            MOUTH
          </h2>
          <h2 className="font-display text-[18vw] text-primary leading-[0.85] distressed-text tracking-tight">
            FEELS
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity: mouthfeelsOpacity }}
          className="flex px-24 gap-16 items-start mt-auto mb-16 z-30"
        >
          <div className="w-[280px]">
            <div className="relative aspect-video cursor-pointer group overflow-hidden">
              <img
                src="/brewmaster.png"
                alt="Brewmaster"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="text-white ml-0.5" size={20} fill="currentColor" />
                </div>
              </div>
            </div>
            <p className="font-serif italic text-xs mt-3 text-secondary">
              Hear it from our brewmaster
              <br />
              <span className="font-bold not-italic">Jeremy Marshall</span>
            </p>
          </div>

          <div className="flex-1 max-w-md space-y-4">
            <p className="font-serif text-[14px] leading-relaxed text-secondary/90">
              A well-rounded, highly drinkable IPA packed with &ldquo;C-word&rdquo; hops
              and rounded out with some simcoe. The taste is a clean mix of refreshing
              citrus, sweet caramel and pleasant bitterness.
            </p>
            <h4 className="font-display text-2xl text-secondary tracking-tight pt-2">STYLE</h4>
            <p className="font-serif text-[14px] leading-relaxed text-secondary/90">
              In the world of India Pale Ales, our darling is a bit of a rare gem.
              We&rsquo;ve been called easy (to drink). We&rsquo;ve been called high
              (ly drinkable). But don&rsquo;t let the names others call us limit your
              perception, man.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 — INGREDIENTS (splatters orbit the bottle) */}
      {/* ============================================================ */}
      <section className="h-screen relative pl-[68px] overflow-hidden">
        {/* Top tagline */}
        <motion.p
          style={{ opacity: ingredientsOpacity }}
          className="absolute top-[12vh] left-[110px] font-serif italic text-primary text-sm"
        >
          Hear it from our brewmaster
        </motion.p>

        {/* Splatter: ORANGE — C HOPS (top-left) */}
        <motion.div
          style={{ opacity: ingredientsOpacity }}
          className="absolute top-[18vh] left-[8vw] w-[230px]"
        >
          <div className="relative">
            <img src="/splatter-red-1.png" alt="" className="w-full h-auto" />
            <div className="absolute inset-0 flex items-center justify-center flex-col text-white -rotate-6 px-8 text-center">
              <h4 className="font-display text-xl tracking-tight">ORANGE — C HOPS</h4>
              <p className="font-serif text-[10px] mt-2 leading-snug max-w-[140px]">
                The use of old-school C-hops brings a touch of citrus flavor that is
                both bright and deep.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Splatter: PINE (mid-left) */}
        <motion.div
          style={{ opacity: ingredientsOpacity }}
          className="absolute top-[44vh] left-[18vw] w-[200px]"
        >
          <div className="relative">
            <img src="/splatter-red-2.png" alt="" className="w-full h-auto" />
            <div className="absolute inset-0 flex items-center justify-center flex-col text-white rotate-3 px-8 text-center">
              <h4 className="font-display text-xl tracking-tight">PINE</h4>
              <p className="font-serif text-[10px] mt-1 leading-snug max-w-[120px]">
                The pine, from hops, brings balance to the citrus and caramel
                flavors that dominate this beer.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Splatter: CARAMEL — MALT (right) */}
        <motion.div
          style={{ opacity: ingredientsOpacity }}
          className="absolute top-[34vh] right-[8vw] w-[260px]"
        >
          <div className="relative">
            <img src="/splatter-black.png" alt="" className="w-full h-auto" />
            <div className="absolute inset-0 flex items-center justify-center flex-col text-white rotate-6 px-8 text-center">
              <h4 className="font-display text-xl tracking-tight">CARAMEL — MALT</h4>
              <p className="font-serif text-[10px] mt-2 leading-snug max-w-[150px]">
                English caramel malt brings a depth of flavor — clean, almost
                biscuit-like, supplying the beautiful orange color.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pint glass bottom-left */}
        <motion.div
          style={{ opacity: ingredientsOpacity }}
          className="absolute -bottom-[4vh] left-[6vw] w-[230px] z-30"
        >
          <img src="/pint-glass.png" alt="Pint of IPA" className="w-full h-auto drop-shadow-xl" />
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 — YEAR ROUND (product lineup, no floating bottle) */}
      {/* ============================================================ */}
      <section className="h-screen relative pl-[68px] flex flex-col items-center justify-center">
        <div className="text-center mb-16 relative">
          <p className="font-serif italic text-secondary text-base mb-2">Availability:</p>
          <div className="relative inline-block">
            <img
              src="/splatter-black.png"
              alt=""
              className="absolute -top-12 -right-16 w-[180px] h-auto opacity-90 -z-0"
            />
            <h2 className="font-display text-[7vw] text-secondary tracking-tight distressed-text leading-none relative z-10">
              YEAR ROUND
            </h2>
          </div>
        </div>

        <div className="flex w-full px-12 gap-10 items-end justify-center">
          <Variant src="/tap-handle.png" label="On tap" h="h-[34vh]" />
          <Variant src="/bottle.png" label="22 oz bottles" sub="6-PACK" h="h-[40vh]" />
          <Variant src="/bottle.png" label="12 oz bottles" sub="6- OR 12-PACK" h="h-[32vh]" />
          <Variant src="/can-12oz.png" label="12 oz cans" h="h-[28vh]" />
          <Variant src="/can-19oz.png" label="19.2 oz cans" h="h-[36vh]" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6 — RECIPES */}
      {/* ============================================================ */}
      <section className="h-screen relative pl-[68px] py-24 px-16 flex flex-col">
        <h2 className="font-handwriting text-5xl text-secondary mb-12 -rotate-3 self-end mr-12">
          Recipes
        </h2>

        <div className="flex gap-16 items-center flex-1">
          <div className="flex-1">
            <img
              src="/ramen.png"
              alt="Ramen with IPA"
              className="w-full aspect-square object-cover shadow-2xl"
            />
          </div>
          <div className="flex-1 space-y-7 max-w-md">
            <h3 className="font-display text-5xl text-secondary leading-[0.95] tracking-tight distressed-text">
              BEER SPEAKS.
              <br />
              BELLIES GRUMBLE.
            </h3>
            <p className="font-serif text-[15px] leading-relaxed text-secondary/90">
              Need a little inspiration for your next meal? We&rsquo;ve got you covered
              with some of our favorite recipes that pair perfectly with an
              ice-cold Lagunitas IPA.
            </p>
            <button className="bg-secondary/80 text-white font-sans font-bold uppercase tracking-[0.2em] text-[11px] px-7 py-3.5 hover:bg-secondary transition-colors">
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FOOTER */}
      {/* ============================================================ */}
      <footer className="bg-primary text-white pl-[68px] py-16 relative z-50">
        <div className="px-16 flex justify-between items-start gap-12">
          <div className="space-y-6">
            <h2 className="font-serif font-extrabold text-3xl tracking-tight distressed-text">
              LAGUNITAS
            </h2>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold block -mt-4">
              Brewing Co.
            </span>
          </div>
          <div className="flex gap-10 font-sans font-bold text-[11px] uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white/70">Beers</a>
            <a href="#" className="hover:text-white/70">Stories</a>
            <a href="#" className="hover:text-white/70">Where to Buy</a>
            <a href="#" className="hover:text-white/70">Contact</a>
          </div>
        </div>
        <p className="font-serif text-xs text-white/60 px-16 pt-12">
          © {new Date().getFullYear()} Lagunitas Brewing Company, Petaluma, CA
        </p>
      </footer>
    </div>
  );
}

function StatRow({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="flex justify-between items-start gap-3">
      <div>
        <p className="font-sans font-bold text-[11px] uppercase tracking-[0.2em] text-secondary">
          {label}
        </p>
        <p className="font-serif italic text-[10px] text-secondary/60 mt-0.5">{sub}</p>
      </div>
      <p className="font-serif font-bold text-2xl leading-none text-secondary">{value}</p>
    </div>
  );
}

function Variant({
  src,
  label,
  sub,
  h,
}: {
  src: string;
  label: string;
  sub?: string;
  h: string;
}) {
  return (
    <div className="flex flex-col items-center gap-5">
      <img src={src} alt={label} className={`${h} object-contain`} />
      <div className="text-center">
        <p className="font-serif text-[11px] text-secondary leading-tight">{label}</p>
        {sub && (
          <p className="font-sans font-bold text-[10px] uppercase tracking-[0.18em] text-secondary mt-0.5">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}
