import{ useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import GithubLogo from "/src/assets/github-svgrepo-com.svg"
import JiraLogo from "/src/assets/jira-1.svg"
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const [_mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const heroRef = useRef(null);
    const featuresRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const navigate = useNavigate()

    const heroInView = useInView(heroRef, { once: false, amount: 0.3 });
    const featuresInView = useInView(featuresRef, { once: true, amount: 0.2 });

    useEffect(() => {
        const handleMouseMove = (e: any) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div className="font-['Outfit']">
            {/* Animated gradient background */}

            {/* Grain texture overlay */}
            <div className="fixed inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Navigation */}
            <motion.nav
                className="relative z-50 flex justify-between items-center px-8 lg:px-16 py-6 backdrop-blur-sm"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
            >
                <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold bg-linear-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent">
                        SynapseAI
                    </span>
                </div>

                <div className="hidden md:flex space-x-8 text-gray-700 font-bold">
                    <a href="#features" className="hover:text-white transition-colors duration-300">Features</a>
                    <a href="#how-it-works" className="hover:text-white transition-colors duration-300">How It Works</a>
                    <a href="#integrations" className="hover:text-white transition-colors duration-300">Integrations</a>
                </div>

                <button className="px-6 py-2.5 bg-linear-to-r from-purple-600 to-blue-500 rounded-full 
                font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105" onClick={()=>navigate("/dashboard")}>
                    Get Started
                </button>
            </motion.nav>

            {/* Hero Section */}
            <motion.section
                ref={heroRef}
                className="relative z-10 px-8 lg:px-16 pt-20 pb-32 min-h-screen flex items-center"
                style={{ y, opacity }}
            >
                <div className="max-w-7xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={heroInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
                        className="text-center"
                    >
                        {/* Floating badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="inline-flex items-center space-x-2 px-4 py-2 bg-black/20 backdrop-blur-sm border border-white/10 rounded-full mb-8"
                        >
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-sm text-gray-700">Powered by Advanced ML</span>
                        </motion.div>

                        {/* Main heading with stagger effect */}
                        <div className="mb-8 overflow-hidden">
                            <motion.h1
                                className="text-6xl lg:text-8xl font-bold mb-6 leading-tight"
                                initial={{ y: 100, opacity: 0 }}
                                animate={heroInView ? { y: 0, opacity: 1 } : {}}
                                transition={{ delay: 0.3, duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
                            >
                                <span className="bg-linear-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent bg-size-[200%_auto] animate-gradient">
                                    Intelligent Ticket
                                </span>
                                <br />
                                <span className="bg-linear-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent bg-size-[200%_auto] animate-gradient">Management</span>
                            </motion.h1>
                        </div>

                        <motion.p
                            className="text-xl lg:text-2xl text-gray-900 max-w-3xl mx-auto mb-12 leading-relaxed"
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            Detect duplicate tickets instantly and get AI-powered fix suggestions.
                            <span className="text-purple-400"> SynapseAI </span>
                            transforms chaos into clarity.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.7, duration: 0.8 }}
                        >
                            <button className="group px-8 py-4 text-black bg-linear-to-r from-purple-600 to-blue-600 rounded-full
                            font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform
                            hover:scale-105 flex items-center space-x-2" onClick={()=>navigate("/dashboard")}>
                                <span>Start Now</span>
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                        </motion.div>

                        {/* Animated dashboard preview */}
                        <motion.div
                            className="mt-20 relative"
                            initial={{ opacity: 0, y: 100, scale: 0.9 }}
                            animate={heroInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ delay: 0.9, duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
                        >
                            <div className="absolute -inset-4 bg-linear-to-r from-purple-600/30 to-blue-600/30 blur-3xl rounded-3xl" />
                            <div className="relative bg-linear-to-br backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                                <div className="flex items-center space-x-2 mb-6">
                                    <div className="w-3 h-3 bg-red-600 rounded-full" />
                                    <div className="w-3 h-3 bg-yellow-600 rounded-full" />
                                    <div className="w-3 h-3 bg-green-600 rounded-full" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-12 bg-linear-to-r from-purple-700/20 to-blue-700/20 rounded-lg animate-pulse" />
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="h-32 bg-linear-to-br from-purple-700/10 to-blue-700/10 rounded-lg" />
                                        <div className="h-32 bg-linear-to-br from-blue-700/10 to-purple-700/10 rounded-lg" />
                                        <div className="h-32 bg-linear-to-br from-purple-700/10 to-blue-700/10 rounded-lg" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Features Section */}
            <section ref={featuresRef} id="features" className="relative z-10 px-8 lg:px-16 py-32">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-5xl lg:text-6xl font-bold mb-6">
                            <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                Powerful Features
                            </span>
                        </h2>
                        <p className="text-xl text-gray-900 max-w-2xl mx-auto">
                            Everything you need to streamline your bug tracking workflow
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "🔍",
                                title: "Duplicate Detection",
                                description: "Advanced ML algorithms identify duplicate tickets in real-time, saving hours of manual review.",
                                gradient: "from-purple-500/10 to-purple-600/5",
                                delay: 0.1
                            },
                            {
                                icon: "🤖",
                                title: "AI Fix Suggestions",
                                description: "Get intelligent recommendations for bug fixes based on historical data and best practices.",
                                gradient: "from-blue-500/10 to-blue-600/5",
                                delay: 0.2
                            },
                            {
                                icon: "⚡",
                                title: "Instant Integration",
                                description: "Seamlessly connects with GitHub and Jira. Set up in minutes, not hours.",
                                gradient: "from-purple-500/10 to-blue-600/5",
                                delay: 0.3
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: feature.delay, duration: 0.8 }}
                                className={`group relative bg-linear-to-br ${feature.gradient} backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:scale-105`}
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 rounded-2xl transition-all duration-500" />
                                <div className="relative z-10">
                                    <div className="text-6xl mb-6">{feature.icon}</div>
                                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                    <p className="text-gray-900 leading-relaxed">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="relative z-10 px-8 lg:px-16 py-32">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl lg:text-6xl font-bold mb-6">
                            <span className="text-gray-900">How It Works</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {/* Connection line */}
                        <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-linear-to-r from-purple-500/50 via-blue-500/50 to-purple-500/50" />

                        {[
                            { step: "01", title: "Connect", desc: "Link your GitHub and Jira accounts" },
                            { step: "02", title: "Analyze", desc: "AI scans and categorizes all tickets" },
                            { step: "03", title: "Optimize", desc: "Get duplicates flagged and fixes suggested" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                viewport={{ once: true }}
                                className="text-center relative"
                            >
                                <div className="relative inline-block mb-6">
                                    <div className="w-24 h-24 bg-linear-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg shadow-purple-500/50">
                                        {item.step}
                                    </div>
                                    <div className="absolute inset-0 bg-linear-to-br from-purple-600 to-blue-600 rounded-full blur-xl opacity-50 animate-pulse" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-900">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Integrations Section */}
            <section id="integrations" className="relative z-10 px-8 lg:px-16 py-10">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl lg:text-6xl font-bold mb-6">
                            <span className="bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                                Seamless Integrations
                            </span>
                        </h2>
                        <p className="text-xl text-gray-900 mb-12">
                            Works with the tools you already use
                        </p>

                        <div className="flex justify-center items-center space-x-12 mb-16">
                            {[{ name: 'GitHub', logo: GithubLogo }, { name: 'Jira', logo: JiraLogo }].map((integration, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.2, duration: 0.6 }}
                                    viewport={{ once: true }}
                                    className="p-4 bg-white/5 backdrop-blur-sm border-2 rounded-3xl flex items-center justify-center text-2xl font-bold hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 hover:scale-110"
                                >
                                    <img src={integration.logo} className='h-10 w-10 px-2' />
                                    <div>
                                        {integration.name}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative z-10 px-8 lg:px-16 pb-16">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto bg-linear-to-br from-purple-700/20 to-blue-700/20 backdrop-blur-xl border border-white/20 rounded-3xl p-16 text-center relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-linear-to-br from-purple-600/10 to-blue-600/10" />
                    <div className="relative z-10">
                        <h2 className="text-5xl font-bold mb-6">Ready to Get Started?</h2>
                        <p className="text-xl text-gray-900 mb-10 max-w-2xl mx-auto">
                            Join teams already using SynapseAI to eliminate duplicate tickets and accelerate bug resolution
                        </p>
                        <button className="px-10 py-5 bg-linear-to-r from-purple-600 to-blue-600 rounded-full font-semibold
                        text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105" onClick={()=>navigate("/dashboard")}>
                            Start Now
                        </button>
                    </div>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 py-12 border-t border-white/10">
                <div className="flex px-8 flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-2 mb-4 md:mb-0">
                        <span className="text-xl font-bold">SynapseAI</span>
                    </div>
                    <div className="text-gray-900 text-sm">
                        © 2026 SynapseAI. All rights reserved.
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default LandingPage;