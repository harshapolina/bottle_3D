import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, Search, Play } from "lucide-react";

export default function Home() {
  const { scrollYProgress } = useScroll();

  const bottleScale = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [1, 0.8, 1.2, 0.9, 0.8, 0.8]);
  const bottleY = useTransform(scrollYProgress, [0, 1], ["0%", "400%"]);

  return (
    <div className="min-h-screen w-full relative flex flex-col border-[16px] border-t-[24px] border-primary">
      {/* Fixed Left Rail */}
      <div className="fixed left-4 top-0 bottom-0 w-16 border-r border-secondary/20 flex flex-col items-center pt-8 gap-8 z-50 mix-blend-multiply bg-background">
        <button className="p-2 hover:bg-black/5 rounded-full transition-colors"><Menu size={24} className="text-secondary" /></button>
        <button className="p-2 hover:bg-black/5 rounded-full transition-colors"><Search size={24} className="text-secondary" /></button>
      </div>

      {/* Top Navbar elements */}
      <div className="fixed top-6 left-24 right-6 flex justify-between items-start z-50 pointer-events-none">
        <div className="flex flex-col items-start pointer-events-auto mix-blend-multiply">
          <h1 className="font-serif font-bold text-primary text-4xl tracking-tighter leading-none distressed-text">LAGUNITAS</h1>
          <span className="font-serif text-primary text-[0.6rem] uppercase tracking-widest font-bold">Brewing Co.</span>
        </div>
        <button className="pointer-events-auto bg-primary text-white font-sans font-bold uppercase tracking-widest text-xs px-6 py-3 rounded-none hover:bg-primary/90 transition-colors">
          Buy Beer
        </button>
      </div>

      {/* Floating Bottle */}
      <motion.div 
        className="fixed left-1/2 top-1/4 -translate-x-1/2 z-40 pointer-events-none w-64 h-[60vh]"
        style={{ scale: bottleScale, y: bottleY }}
      >
        <img src="/bottle.png" alt="Lagunitas IPA" className="w-full h-full object-contain drop-shadow-2xl" />
      </motion.div>

      {/* SECTION 1: HERO */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden pl-16">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-90 z-10 mix-blend-multiply">
          <motion.h2 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-[14vw] leading-[0.8] text-primary whitespace-nowrap distressed-text"
          >
            UNLIMITED
          </motion.h2>
          <motion.h2 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-[14vw] leading-[0.8] text-primary whitespace-nowrap distressed-text"
          >
            RELEASE
          </motion.h2>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30 mix-blend-multiply">
          <motion.h2 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-display text-[22vw] leading-[0.8] text-primary whitespace-nowrap distressed-text mt-8"
          >
            IPA
          </motion.h2>
        </div>
        
        {/* Bottom stats and copy */}
        <div className="absolute bottom-12 left-24 right-12 flex justify-between items-end z-20">
          <div className="max-w-sm">
            <p className="font-serif italic text-primary/80 mb-2">Unlimited release</p>
            <h3 className="font-serif font-bold text-3xl mb-4">INDIA PALE ALE</h3>
          </div>
          <div className="text-right border-l-2 border-secondary/20 pl-6 py-2">
            <div className="flex gap-6 mb-2">
              <div>
                <p className="font-bold text-2xl">6.2<span className="text-sm">%</span></p>
                <p className="text-xs uppercase tracking-widest font-bold">ABV</p>
              </div>
              <div>
                <p className="font-bold text-2xl">51.1</p>
                <p className="text-xs uppercase tracking-widest font-bold">IBU</p>
              </div>
              <div>
                <p className="font-bold text-2xl">1.059</p>
                <p className="text-xs uppercase tracking-widest font-bold">OG</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INFO */}
      <section className="min-h-screen relative flex items-center pl-32 pr-24 z-20">
        <div className="max-w-xl">
          <p className="font-serif text-xl leading-relaxed mb-8">
            Lagunitas IPA was our first seasonal way back in 1995. The recipe was formulated with malt and hops working together to balance it all out on your ‘buds so you can knock back more than one without wearing yourself out.
          </p>
          <button className="bg-secondary text-white font-sans font-bold uppercase tracking-widest text-xs px-8 py-4 hover:bg-secondary/80 transition-colors">
            Buy Now
          </button>
        </div>
      </section>

      {/* SECTION 3: MOUTHFEELS */}
      <section className="min-h-screen relative flex flex-col justify-center pl-16 z-20">
        <div className="relative w-full flex justify-center items-center mb-24 mix-blend-multiply">
          <h2 className="font-display text-[15vw] text-primary leading-none absolute left-[-5vw] z-10">MOUTH</h2>
          <h2 className="font-display text-[15vw] text-primary leading-none absolute right-[-5vw] z-10">FEELS</h2>
        </div>
        
        <div className="flex px-24 gap-16 items-start mt-48">
          <div className="flex-1 relative aspect-video cursor-pointer group">
            <img src="/brewmaster.png" alt="Brewmaster Jeremy Marshall" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="text-white ml-1" fill="currentColor" />
              </div>
            </div>
            <p className="font-serif font-bold mt-4 uppercase tracking-widest text-xs">Hear it from our brewmaster Jeremy Marshall</p>
          </div>
          <div className="flex-1 space-y-6">
            <h3 className="font-serif font-bold text-2xl border-b-2 border-primary inline-block pb-1">STYLE</h3>
            <p className="font-serif leading-relaxed text-lg">
              A well-rounded, highly drinkable IPA. A bit of Caramel Malt barley provides the richness that mellows out the twang of the hops.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: INGREDIENTS */}
      <section className="min-h-[120vh] relative pl-16 z-20 flex flex-col justify-center">
        <div className="absolute top-24 left-24 w-64 mix-blend-multiply">
          <img src="/splatter-red-1.png" alt="" className="w-full h-auto opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center flex-col text-white transform -rotate-12">
            <h4 className="font-display text-2xl">ORANGE</h4>
            <p className="font-serif font-bold text-sm tracking-widest">C HOPS</p>
          </div>
        </div>
        <div className="absolute bottom-48 left-32 w-48 mix-blend-multiply">
          <img src="/splatter-red-2.png" alt="" className="w-full h-auto opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center flex-col text-white transform rotate-6">
            <h4 className="font-display text-2xl">PINE</h4>
          </div>
        </div>
        <div className="absolute top-1/2 right-32 w-56 mix-blend-multiply">
          <img src="/splatter-black.png" alt="" className="w-full h-auto opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center flex-col text-white transform rotate-12">
            <h4 className="font-display text-xl">CARAMEL</h4>
            <p className="font-serif font-bold text-sm tracking-widest">MALT</p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-16 w-80 z-50">
          <img src="/pint-glass.png" alt="Pint of IPA" className="w-full h-auto drop-shadow-xl" />
        </div>
      </section>

      {/* SECTION 5: YEAR ROUND */}
      <section className="min-h-screen relative flex flex-col items-center justify-center pl-16 z-20 pt-32">
        <div className="text-center mb-24 relative mix-blend-multiply">
          <p className="font-serif italic text-xl mb-4">Availability:</p>
          <div className="relative inline-block">
            <img src="/splatter-black.png" alt="" className="absolute inset-0 w-[120%] h-[120%] -left-[10%] -top-[10%] opacity-10 -z-10 object-cover" />
            <h2 className="font-display text-8xl text-secondary">YEAR ROUND</h2>
          </div>
        </div>
        
        <div className="flex w-full px-12 gap-8 items-end justify-center">
          <div className="flex flex-col items-center gap-6">
            <img src="/tap-handle.png" alt="On tap" className="h-64 object-contain" />
            <p className="font-sans font-bold text-xs uppercase tracking-widest">On tap</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <img src="/bottle.png" alt="22oz bottle" className="h-72 object-contain" />
            <p className="font-sans font-bold text-xs uppercase tracking-widest">22 oz bottles 6-PACK</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <img src="/bottle.png" alt="12oz bottle" className="h-56 object-contain" />
            <p className="font-sans font-bold text-xs uppercase tracking-widest">12 oz bottles 6- OR 12-PACK</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <img src="/can-12oz.png" alt="12oz can" className="h-48 object-contain" />
            <p className="font-sans font-bold text-xs uppercase tracking-widest">12 oz cans</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <img src="/can-19oz.png" alt="19.2oz can" className="h-64 object-contain" />
            <p className="font-sans font-bold text-xs uppercase tracking-widest">19.2 oz cans</p>
          </div>
        </div>
      </section>

      {/* SECTION 6: RECIPES */}
      <section className="min-h-screen relative flex flex-col pl-16 z-20 py-32 px-24 bg-white/40">
        <h2 className="font-handwriting text-6xl text-primary mb-16 rotate-[-5deg]">Recipes</h2>
        
        <div className="flex gap-16 items-center">
          <div className="flex-1">
            <img src="/ramen.png" alt="Ramen with IPA" className="w-full aspect-square object-cover shadow-2xl border-8 border-white transform -rotate-2" />
          </div>
          <div className="flex-1 space-y-8">
            <h3 className="font-display text-6xl text-secondary leading-[0.9] mix-blend-multiply">
              BEER SPEAKS.<br/>
              BELLIES GRUMBLE.
            </h3>
            <p className="font-serif text-lg leading-relaxed max-w-md">
              Need a little inspiration for your next meal? We've got you covered with some of our favorite recipes that pair perfectly with an ice-cold Lagunitas IPA.
            </p>
            <button className="bg-primary text-white font-sans font-bold uppercase tracking-widest text-xs px-8 py-4 hover:bg-primary/90 transition-colors">
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-white pl-16 py-24 relative z-50">
        <div className="px-24 flex justify-between items-start">
          <div className="space-y-8">
            <h2 className="font-serif font-bold text-4xl tracking-tighter">LAGUNITAS</h2>
            <div className="flex gap-8 font-sans font-bold text-sm uppercase tracking-widest">
              <a href="#" className="hover:text-white/80">Beers</a>
              <a href="#" className="hover:text-white/80">Stories</a>
              <a href="#" className="hover:text-white/80">Where to Buy</a>
              <a href="#" className="hover:text-white/80">Contact</a>
            </div>
            <p className="font-serif text-xs text-white/60 pt-16">
              © {new Date().getFullYear()} Lagunitas Brewing Company, Petaluma, CA
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
