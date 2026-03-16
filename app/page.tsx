"use client";

import * as React from "react";
import { AnimatedNavFramer } from "@/components/animated-nav-framer";
import { Button } from "@/components/ui/button";
import AnimatedButton from "@/components/ui/animated-button";
import SocialFlipButton from "@/components/ui/social-flip-button";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import {
  Zap,
  Target,
  Compass,
  ArrowRight,
  CheckCircle2,
  Clock,
  Search,
  LineChart,
  Sparkles
} from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type Variants
} from "framer-motion";

// --- Components ---

/**
 * Starfield Background Component - generates animated moving stars
 */
function Starfield() {
  const [stars, setStars] = React.useState<{ id: number; top: string; left: string; size: number; duration: string }[]>([]);

  React.useEffect(() => {
    // Generate static stars data on mount to avoid hydration mismatch
    const generatedStars = Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 0.5,
      duration: `${Math.random() * 3 + 2}s`,
    }));
    setStars(generatedStars);
  }, []);

  const { scrollY } = useScroll();
  const starY = useTransform(scrollY, [0, 5000], [0, 500]); // Subtle parallax scroll

  return (
    <div className="fixed inset-0 z-0 bg-[#050510] overflow-hidden pointer-events-none">
      <div className="absolute inset-0 aurora-bg opacity-30" />
      <motion.div style={{ y: starY }} className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: star.duration
            } as any}
          />
        ))}
      </motion.div>
    </div>
  );
}


/**
 * Magnetic Button Effect
 */
function MagneticButton({ children, className, variant = "default", size = "lg" }: {
  children: React.ReactNode;
  className?: string;
  variant?: any;
  size?: any;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.4, y: y * 0.4 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", damping: 15, stiffness: 150, mass: 0.1 }}
      className="inline-block"
    >
      <Button variant={variant} size={size} className={className}>
        {children}
      </Button>
    </motion.div>
  );
}

// --- Framer Motion Variants ---

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  },
};

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 12, stiffness: 100 }
  },
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  },
};

// --- Main Page Component ---

export default function HomePage() {
  const [mounted, setMounted] = React.useState(false);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 150]);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-[#050510]" />;
  }

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-primary/30 overflow-x-hidden">

      <Starfield />

      <AnimatedNavFramer />

      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 max-w-5xl levitate"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs font-bold uppercase tracking-widest text-primary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Built for speed. Optimized for Aura.
            </div>

            <motion.h1
              className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[1.05]"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {["Ideas", "Don't", "Build", "Startups.", "Execution", "Does."].map((word, i) => (
                <motion.span key={i} variants={wordReveal} className="inline-block mr-3 last:mr-0">
                  {word === "Execution" ? <span className="gradient-text italic pb-2 leading-relaxed">Execution</span> : word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4 md:px-0"
            >
              Aura helps turn ideas into clear strategies and weekly plans to stop overthinking and start building.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="pt-8 px-4"
            >
              <MagneticButton className="w-full md:w-auto h-16 px-12 rounded-full bg-white text-black hover:bg-gray-100 font-bold text-lg md:text-xl shadow-[0_0_40px_rgba(255,255,255,0.2)] group">
                Start Your First Weekly Plan
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </motion.div>
          </motion.div>
        </section>

        {/* Sticky Stacking Cards (Problem vs. Solution) */}
        <section className="py-24 md:py-40">
          <div className="text-center space-y-4 px-4 mb-24 md:mb-32">
            <h2 className="text-4xl md:text-7xl font-bold tracking-tight">Why you need Aura</h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">The bridge between thinking and doing. Stop overthinking and start building.</p>
          </div>

          <div className="relative max-w-4xl mx-auto px-4 flex flex-col gap-32">
            {[
              {
                id: 1,
                prob: "Too many ideas, no clear focus.",
                sol: "Aura defines the highest-impact tasks using proprietary AI frameworks, ensuring you always work on what moves the needle.",
                color: "from-blue-600/20"
              },
              {
                id: 2,
                prob: "No mentor to discuss critical ideas.",
                sol: "Aura acts as a sophisticated brainstorming partner, challenging your assumptions and refining your strategy 24/7.",
                color: "from-purple-600/20"
              },
              {
                id: 3,
                prob: "Confused between multiple strategies.",
                sol: "Aura compares options logically using market data and logical trees, removing the paralysis of choice.",
                color: "from-pink-600/20"
              },
              {
                id: 4,
                prob: "Don't know what to do next.",
                sol: "Aura creates a daily execution plan that cures decision fatigue. Wake up, open Aura, and execute.",
                color: "from-emerald-600/20"
              }
            ].map((card, index) => (
              <div 
                key={card.id} 
                className="sticky w-full"
                style={{ 
                  top: `${120 + (index * 40)}px`,
                  zIndex: index + 1
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-[1.25rem] border border-white/10 p-2 md:rounded-[1.5rem] md:p-3 shadow-2xl"
                >
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div
                    className="p-6 md:p-12 rounded-xl overflow-hidden group bg-[#0a0a1a]/90 relative backdrop-blur-3xl"
                    style={{
                      backgroundImage: `linear-gradient(to bottom right, ${card.color.split(' ')[0].replace('from-', '')}15, transparent)`
                    }}
                  >
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
                      <div className="space-y-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[10px] font-black uppercase tracking-widest border border-red-500/20">The Friction 0{card.id}</span>
                        <h3 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">{card.prob}</h3>
                      </div>
                      <div className="space-y-4 border-l-0 md:border-l border-white/10 pt-6 md:pt-0 pl-0 md:pl-10">
                        <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">The Aura Solution</span>
                        <p className="text-base md:text-xl text-gray-400 leading-relaxed font-medium">{card.sol}</p>
                      </div>
                    </div>
                    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-white/10 transition-colors duration-700" />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        {/* Product Demo Section */}
        <section className="py-20 md:py-32 relative px-4 md:px-0">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative levitate"
            >
              <div className="glass-card rounded-[2.5rem] aspect-video border-white/10 overflow-hidden bg-black/40 p-1 flex flex-col shadow-2xl">
                <div className="flex items-center gap-1.5 px-4 h-10 border-b border-white/5">
                  <div className="h-2 w-2 rounded-full bg-red-500/50" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                  <div className="h-2 w-2 rounded-full bg-green-500/50" />
                </div>
                <div className="flex-grow relative overflow-hidden">
                  <img
                    src="/demo-dashboard.gif"
                    alt="Aura AI Coach Dashboard Demo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-[80px] animate-pulse" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">See How the <br className="hidden md:block" /><span className="gradient-text italic pb-2 leading-relaxed">AI Coach</span> Works</h2>
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  Inside the dashboard, the AI analyzes your goals, asks the right questions, and generates a clear weekly execution plan.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  You can interact with it anytime to get guidance, refine ideas, or evaluate decisions.
                </p>
              </div>

              <div className="space-y-6">
                <MagneticButton className="h-14 px-8 rounded-full bg-primary text-white font-bold group">
                  Explore the Aura AI Coach Dashboard
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </MagneticButton>
                <p className="text-gray-400 italic font-medium leading-relaxed max-w-sm">
                  Define your <span className="text-white">most important goal</span> so you stop chasing distractions and focus on what actually moves your business forward.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-32 space-y-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold">Built for Extreme Consistency</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { title: "Weekly Execution Planning", icon: Clock, desc: "Divide complex goals into actionable daily steps." },
              { title: "AI Strategic Advisor", icon: Target, desc: "Bespoke advice tailored to your specific market." },
              { title: "Accountability Check-Ins", icon: Search, desc: "Keep pace with your goals with daily check-ins." },
              { title: "Decision-Making Support", icon: Compass, desc: "Logical frameworks for high-stakes choices." },
              { title: "Reflection & Learning", icon: LineChart, desc: "Optimize your output based on past performance." }
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-colors group levitate"
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold mb-3">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-20 md:py-32 rounded-[2.5rem] md:rounded-[4rem] bg-indigo-500/5 border border-indigo-500/10 px-6 md:px-16 overflow-hidden relative levitate mx-4 md:mx-0">
          <div className="relative z-10 max-w-5xl mx-auto space-y-12 md:space-y-20">
            <div className="text-center space-y-6">
              <h2 className="text-2xl md:text-5xl font-medium max-w-4xl mx-auto leading-tight italic">
                "Great companies are built with clear thinking and disciplined execution."
              </h2>
              <p className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm">Aura Framework v2.0</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Startup Founders",
                "Solo Entrepreneurs",
                "Freelancers & Agency Owners",
                "Creators & Builders"
              ].map((target, i) => (
                <div key={i} className="glass-card py-10 px-6 rounded-2xl text-center font-bold text-lg hover:bg-white/5 transition-all hover:-translate-y-1">
                  {target}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#8a2be210_0%,_transparent_100%)] pointer-events-none" />
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 space-y-24">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter">Simple, execution-focused pricing</h2>
            <p className="text-gray-400 text-xl font-medium">Choose your speed of execution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">

            <motion.div
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-[2.5rem] space-y-8 h-full flex flex-col levitate"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Starter</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-black">$9</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                <p className="text-gray-400 text-sm">For individuals wanting clarity.</p>
              </div>
              <ul className="space-y-4 flex-grow">
                {["Goal Clarity System", "Weekly Execution Plan", "Progress Tracking"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" /> {item}
                  </li>
                ))}
              </ul>
              <AnimatedButton className="w-full h-12 rounded-2xl border border-white/10 hover:bg-white/5 bg-transparent text-white font-semibold">Start Free Trial</AnimatedButton>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="animated-border-box h-full levitate"
            >
              <div className="glass-card p-10 rounded-[2.5rem] bg-[#0a0a1a] space-y-8 h-full flex flex-col relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase shadow-[0_0_20px_#8a2be2]">
                  Recommended
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-primary">Builder</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-black">$19</span>
                    <span className="text-gray-500">/mo</span>
                  </div>
                  <p className="text-gray-400 text-sm">Everything in Starter, plus more.</p>
                </div>
                <ul className="space-y-4 flex-grow">
                  {["Advanced AI Strategic Advisor", "Decision-making support", "Productivity guides", "Weekly progress reviews"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-white">
                      <Zap className="h-5 w-5 text-primary fill-primary/20" /> {item}
                    </li>
                  ))}
                </ul>
                <AnimatedButton className="w-full h-16 rounded-2xl bg-white text-black font-extrabold text-lg hover:bg-gray-100">
                  Start Building Smarter
                </AnimatedButton>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-[2.5rem] space-y-8 h-full flex flex-col levitate"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Founder Pro</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-black">$39</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                <p className="text-gray-400 text-sm">For serious founders.</p>
              </div>
              <ul className="space-y-4 flex-grow">
                {["Everything in Builder", "Strategic idea evaluation", "Priority AI responses", "Dedicated support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-indigo-500" /> {item}
                  </li>
                ))}
              </ul>
              <AnimatedButton className="w-full h-12 rounded-2xl border border-white/10 hover:bg-white/5 bg-transparent text-white font-semibold">Upgrade to Pro</AnimatedButton>
            </motion.div>

          </div>
        </section>

      </main>

      <footer className="relative z-10 border-t border-white/5 mt-32 bg-[#050510]/80 backdrop-blur-xl py-12 md:py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-8 text-center md:text-left">
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter md:max-w-xl">Start Building Smarter.</h2>
            <div className="flex flex-col md:flex-row gap-8 justify-center md:justify-start items-center">
              <MagneticButton className="w-full md:w-auto h-14 px-10 rounded-full bg-primary flex text-white hover:bg-primary/90 font-bold">
                Start Your Plan Now
              </MagneticButton>
              <div className="flex flex-col items-center md:items-start gap-4">
                <p className="text-gray-400 text-sm font-medium">Have questions? We're here to help</p>
                <SocialFlipButton className="p-0 scale-90 md:scale-100" itemClassName="h-10 w-10" />
              </div>
            </div>
          </div>
          <div className="space-y-4 text-center md:text-right text-gray-500">
            <div className="text-white font-black text-3xl tracking-tighter">AURA.</div>
            <p className="text-sm italic">Execute with clarity. Build with Aura.</p>
            <div className="flex gap-6 justify-center md:justify-end text-xs font-medium uppercase tracking-widest pt-4">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

