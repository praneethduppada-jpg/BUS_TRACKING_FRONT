import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, MapPin, Sun, Cloud, TreePine } from 'lucide-react';
export const ModernLoadingAnimation = ({ onComplete }) => {
    const [animationPhase, setAnimationPhase] = useState('loading');
    const [showContent, setShowContent] = useState(false);
    useEffect(() => {
        const timer1 = setTimeout(() => setAnimationPhase('journey'), 1000);
        const timer2 = setTimeout(() => setAnimationPhase('arriving'), 7000);
        const timer3 = setTimeout(() => setAnimationPhase('complete'), 9000);
        const timer4 = setTimeout(() => {
            setShowContent(true);
            setTimeout(onComplete, 1000);
        }, 10000);
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
            clearTimeout(timer4);
        };
    }, [onComplete]);
    // SVG path for curved road
    const roadPath = "M 50 400 Q 200 300 350 250 Q 500 200 650 180 Q 800 160 950 150";
    const pathLength = 1000; // Approximate path length for animation
    return (_jsxs("div", { className: "fixed inset-0 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-hidden", children: [_jsxs("div", { className: "absolute inset-0", children: [_jsxs(motion.div, { className: "absolute top-10 right-20", initial: { scale: 0, rotate: -90 }, animate: {
                            scale: 1,
                            rotate: 0,
                            y: [0, -10, 0]
                        }, transition: {
                            scale: { duration: 2, ease: "easeOut" },
                            rotate: { duration: 2, ease: "easeOut" },
                            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                        }, children: [_jsx(Sun, { className: "w-16 h-16 text-yellow-300" }), _jsx("div", { className: "absolute inset-0 w-16 h-16 bg-yellow-300/20 rounded-full animate-ping" })] }), [...Array(5)].map((_, i) => (_jsx(motion.div, { className: "absolute", style: {
                            top: `${20 + i * 15}%`,
                            left: `-10%`,
                        }, animate: {
                            x: ['0vw', '110vw'],
                        }, transition: {
                            duration: 15 + i * 3,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 2,
                        }, children: _jsx(Cloud, { className: `w-${8 + i * 2} h-${6 + i} text-white/60` }) }, i))), _jsx("div", { className: "absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-green-400/30 to-transparent", children: [...Array(8)].map((_, i) => (_jsx(motion.div, { className: "absolute bottom-0", style: {
                                left: `${10 + i * 12}%`,
                            }, initial: { scale: 0, y: 20 }, animate: { scale: 1, y: 0 }, transition: {
                                delay: 0.5 + i * 0.2,
                                duration: 0.8,
                                ease: "easeOut"
                            }, children: _jsx(TreePine, { className: "w-6 h-8 text-green-600/60" }) }, i))) })] }), _jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: _jsxs("svg", { viewBox: "0 0 1000 500", className: "w-full h-full max-w-6xl", style: { filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' }, children: [_jsx(motion.path, { d: roadPath, stroke: "rgba(75, 85, 99, 0.8)", strokeWidth: "60", fill: "none", strokeLinecap: "round", initial: { pathLength: 0 }, animate: { pathLength: animationPhase === 'loading' ? 0 : 1 }, transition: { duration: 6, ease: "easeInOut" } }), _jsx(motion.path, { d: roadPath, stroke: "rgba(255, 255, 255, 0.9)", strokeWidth: "4", fill: "none", strokeLinecap: "round", strokeDasharray: "20 15", initial: { pathLength: 0, strokeDashoffset: 100 }, animate: {
                                pathLength: animationPhase === 'loading' ? 0 : 1,
                                strokeDashoffset: animationPhase === 'journey' ? -200 : 100
                            }, transition: {
                                pathLength: { duration: 6, ease: "easeInOut" },
                                strokeDashoffset: { duration: 8, ease: "linear", repeat: Infinity }
                            } }), _jsxs(motion.g, { initial: { scale: 0 }, animate: { scale: 1 }, transition: { delay: 1, duration: 0.5 }, children: [_jsx("circle", { cx: "50", cy: "400", r: "15", fill: "hsl(var(--success))" }), _jsx("foreignObject", { x: "20", y: "380", width: "60", height: "40", children: _jsx("div", { className: "flex items-center justify-center", children: _jsx(MapPin, { className: "w-6 h-6 text-white" }) }) })] }), _jsxs(motion.g, { initial: { scale: 0 }, animate: { scale: animationPhase === 'arriving' || animationPhase === 'complete' ? 1.2 : 1 }, transition: {
                                scale: { duration: 0.5, ease: "easeOut" },
                                delay: animationPhase === 'arriving' ? 0 : 1.5
                            }, children: [_jsx("circle", { cx: "950", cy: "150", r: "15", fill: "hsl(var(--destructive))" }), _jsx("foreignObject", { x: "920", y: "130", width: "60", height: "40", children: _jsx("div", { className: "flex items-center justify-center", children: _jsx(MapPin, { className: "w-6 h-6 text-white" }) }) })] }), _jsx(motion.g, { initial: { offsetDistance: "0%" }, animate: {
                                offsetDistance: animationPhase === 'loading' ? "0%" :
                                    animationPhase === 'journey' ? "95%" :
                                        animationPhase === 'arriving' ? "100%" : "100%"
                            }, transition: {
                                duration: animationPhase === 'arriving' ? 1.5 : 6,
                                ease: animationPhase === 'arriving' ? [0.25, 0.46, 0.45, 0.94] : "easeInOut",
                            }, style: {
                                offsetPath: `path('${roadPath}')`,
                                offsetRotate: "auto",
                            }, children: _jsxs(motion.g, { animate: {
                                    scale: animationPhase === 'arriving' ? [1, 1.1, 0.95, 1.05, 1] : 1,
                                    rotate: animationPhase === 'arriving' ? [0, -2, 2, -1, 0] : 0,
                                }, transition: {
                                    duration: animationPhase === 'arriving' ? 1 : 0,
                                    ease: "easeOut"
                                }, children: [_jsx("ellipse", { cx: "0", cy: "25", rx: "25", ry: "8", fill: "rgba(0,0,0,0.3)" }), _jsx("rect", { x: "-20", y: "-10", width: "40", height: "20", rx: "8", fill: "hsl(var(--primary))" }), _jsx("rect", { x: "-15", y: "-8", width: "30", height: "8", rx: "2", fill: "rgba(255,255,255,0.8)" }), _jsx("rect", { x: "12", y: "-2", width: "6", height: "12", rx: "1", fill: "hsl(var(--primary-dark))" }), _jsx(motion.circle, { cx: "-10", cy: "12", r: "4", fill: "hsl(var(--muted-foreground))", animate: { rotate: animationPhase === 'journey' ? 360 : 0 }, transition: { duration: 1, repeat: Infinity, ease: "linear" } }), _jsx(motion.circle, { cx: "10", cy: "12", r: "4", fill: "hsl(var(--muted-foreground))", animate: { rotate: animationPhase === 'journey' ? 360 : 0 }, transition: { duration: 1, repeat: Infinity, ease: "linear" } }), _jsx("foreignObject", { x: "-8", y: "-6", width: "16", height: "12", children: _jsx("div", { className: "flex items-center justify-center text-white", children: _jsx(Bus, { className: "w-3 h-3" }) }) })] }) })] }) }), _jsx("div", { className: "absolute bottom-20 left-1/2 transform -translate-x-1/2", children: _jsx(motion.div, { className: "bg-white/20 backdrop-blur-sm rounded-full px-6 py-3", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 2 }, children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(motion.div, { className: "w-2 h-2 bg-white rounded-full", animate: {
                                    scale: [1, 1.2, 1],
                                    opacity: [1, 0.7, 1]
                                }, transition: {
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                } }), _jsxs("span", { className: "text-white font-medium", children: [animationPhase === 'loading' && 'Preparing journey...', animationPhase === 'journey' && 'Bus en route...', animationPhase === 'arriving' && 'Arriving at destination...', animationPhase === 'complete' && 'Journey complete!'] })] }) }) }), _jsxs(motion.div, { className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center", initial: { opacity: 0, scale: 0.8 }, animate: { opacity: showContent ? 0 : 1, scale: showContent ? 0.8 : 1 }, transition: { duration: 0.5 }, children: [_jsx(motion.h1, { className: "text-4xl md:text-6xl font-bold text-white mb-4", initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.5, duration: 1 }, children: "Smart Bus" }), _jsx(motion.h2, { className: "text-2xl md:text-4xl font-semibold text-white/90", initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.8, duration: 1 }, children: "Tracking System" })] }), animationPhase === 'complete' && (_jsx("div", { className: "absolute inset-0 pointer-events-none", children: [...Array(20)].map((_, i) => (_jsx(motion.div, { className: "absolute w-2 h-2 bg-white rounded-full", style: {
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }, initial: { scale: 0, opacity: 0 }, animate: {
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                        y: [0, -50, -100],
                    }, transition: {
                        duration: 2,
                        delay: Math.random() * 1,
                        ease: "easeOut"
                    } }, i))) })), _jsx(AnimatePresence, { children: showContent && (_jsx(motion.div, { className: "absolute inset-0 bg-background", initial: { clipPath: 'circle(0% at 50% 50%)' }, animate: { clipPath: 'circle(150% at 50% 50%)' }, transition: { duration: 1, ease: "easeInOut" } })) })] }));
};
