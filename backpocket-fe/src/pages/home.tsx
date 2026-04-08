import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroBg from "../assets/hero_bg.png";
import { BrainIcon } from "../icons/Brain";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: [0, 0, 0.2, 1] as const },
    }),
};

const features = [
    { emoji: "🔗", title: "Save Links", desc: "Bookmark any URL from the web. Always accessible, never lost." },
    { emoji: "📺", title: "Embed Videos", desc: "Paste a YouTube link and watch it directly inside your library." },
    { emoji: "🐦", title: "Archive Tweets", desc: "Save posts from X (Twitter) with full native embed support." },
    { emoji: "🔄", title: "Share Library", desc: "Generate a public link and share your entire collection instantly." },
];

export function Home() {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-200 font-outfit relative overflow-hidden">
            {/* Subtle background */}
            <img
                src={heroBg}
                alt=""
                className="absolute inset-0 w-full h-full object-cover z-0 select-none opacity-50"
            />

            {/* Navbar */}
            <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] as const }}
                className="relative z-10 flex justify-between items-center px-10 py-6 max-w-6xl mx-auto"
            >
                <div className="flex items-center gap-2 text-xl font-bold text-zinc-100">
                    <span className="text-orange-500"><BrainIcon /></span>
                    Brainly
                </div>
                <div className="flex items-center gap-3">
                    <Link to="/signin">
                        <button className="px-5 py-2 text-zinc-400 hover:text-zinc-100 font-medium transition text-sm">Log in</button>
                    </Link>
                    <Link to="/signup">
                        <button className="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-medium text-sm transition shadow-sm">Sign up free</button>
                    </Link>
                </div>
            </motion.nav>

            {/* Hero */}
            <section className="relative z-10 max-w-4xl mx-auto text-center pt-24 pb-20 px-6">
                <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold mb-6 tracking-wider uppercase"
                >
                    Your second brain
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-zinc-50 tracking-tight leading-tight mb-6"
                >
                    Save everything.<br />Forget nothing.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-zinc-400 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed mb-10"
                >
                    Links, YouTube videos, tweets — all organized in one clean space.
                    Share your entire library with a single click.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.65 }}
                    className="flex justify-center gap-4"
                >
                    <Link to="/signup">
                        <button className="px-8 py-3 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-semibold transition shadow-lg shadow-orange-900/20">
                            Get Started — It's Free
                        </button>
                    </Link>
                    <Link to="/signin">
                        <button className="px-8 py-3 border border-zinc-700 hover:bg-zinc-800 text-zinc-300 rounded-lg font-semibold transition">
                            Sign In
                        </button>
                    </Link>
                </motion.div>
            </section>

            {/* Divider */}
            <div className="relative z-10 max-w-5xl mx-auto border-t border-zinc-800/60" />

            {/* Features with staggered entrance */}
            <section className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-10 py-20">
                {features.map((f, i) => (
                    <motion.div
                        key={f.title}
                        custom={i}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                    >
                        <div className="text-2xl mb-3">{f.emoji}</div>
                        <h3 className="text-zinc-200 font-semibold text-sm mb-1">{f.title}</h3>
                        <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
                    </motion.div>
                ))}
            </section>
        </div>
    );
}
