import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos } from '../redux/slices/photoSlice';
import PhotoCard from '../components/PhotoCard';
import { ArrowRight, Sparkles, Aperture, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const dispatch = useDispatch();
    const { items: photos, status } = useSelector((state) => state.photos);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPhotos());
        }
    }, [status, dispatch]);

    const featuredPhotos = photos
        .filter(p => p.status === 'approved')
        .slice(0, 3);

    // Fade Up Animation Variant
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Hero Section */}
            <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0 select-none">
                    <img
                        src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=2548&auto=format&fit=crop"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto text-center space-y-8"
                    >
                        <motion.div variants={fadeInUp} className="flex justify-center">
                            <span className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-white/90 text-sm font-medium shadow-2xl">
                                <Sparkles size={16} className="text-yellow-400" />
                                <span>Curated Photography Platform</span>
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="text-6xl md:text-8xl font-bold text-white tracking-tighter leading-[0.9]"
                        >
                            Capture the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300">extraordinary.</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed font-light"
                        >
                            The premier destination for photographers to showcase their portfolio and connect with a global audience.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <Link
                                to="/explore"
                                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center space-x-2"
                            >
                                <Aperture size={20} />
                                <span>Start Exploring</span>
                            </Link>
                            <Link
                                to="/register"
                                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all flex items-center justify-center"
                            >
                                Create Portfolio
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/50 space-y-2"
                >
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
                </motion.div>
            </section>

            {/* Stats / Branding Strip */}
            <section className="bg-background border-b border-border py-12">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { label: 'Photographers', value: '2k+' },
                        { label: 'Photos Uploaded', value: '15k+' },
                        { label: 'Daily Views', value: '50k+' },
                        { label: 'Countries', value: '85+' },
                    ].map((stat, idx) => (
                        <div key={idx} className="space-y-1">
                            <h3 className="text-3xl font-display font-bold text-foreground">{stat.value}</h3>
                            <p className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Section */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-primary font-medium">
                            <TrendingUp size={20} />
                            <span className="uppercase tracking-widest text-sm">Trending Now</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground">Featured Collections</h2>
                    </div>

                    <Link to="/explore" className="group hidden md:flex items-center space-x-2 text-lg font-medium text-muted-foreground hover:text-foreground transition-colors">
                        <span>View all work</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredPhotos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <PhotoCard photo={photo} showActions />
                        </motion.div>
                    ))}

                    {/* Empty State / Loading */}
                    {featuredPhotos.length === 0 && [1, 2, 3].map(i => (
                        <div key={i} className="aspect-square bg-muted/30 rounded-2xl animate-pulse" />
                    ))}
                </div>

                <div className="mt-12 md:hidden flex justify-center">
                    <Link to="/explore" className="btn-secondary w-full flex items-center justify-center space-x-2">
                        <span>View all work</span>
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 bg-foreground text-background relative overflow-hidden">
                <div className="absolute inset-0 bg-accent/5 opacity-20 pointer-events-none" />
                <div className="relative max-w-4xl mx-auto px-4 text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold">Ready to showcase your creativity?</h2>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                        Join thousands of professional photographers who use SnapGallery to manage their portfolios.
                    </p>
                    <Link to="/register" className="inline-block px-8 py-4 bg-background text-foreground font-bold rounded-full hover:bg-background/90 transition-all transform hover:scale-105">
                        Get Started for Free
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
