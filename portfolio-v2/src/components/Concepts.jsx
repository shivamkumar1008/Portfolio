import React from 'react';
import LogoLoop from './LogoLoop';
import { BiBarChartAlt2, BiBrain, BiNetworkChart, BiMessageRoundedDots, BiBot, BiLayer, BiSearchAlt, BiCamera, BiLineChart } from 'react-icons/bi';

const concepts = [
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-indigo-400 transition-colors"><BiBarChartAlt2 className="text-xl" /><span className="text-lg font-medium">Data Analysis</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-indigo-400 transition-colors"><BiBrain className="text-xl" /><span className="text-lg font-medium">Machine Learning</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-indigo-400 transition-colors"><BiNetworkChart className="text-xl" /><span className="text-lg font-medium">Neural Networks</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-indigo-400 transition-colors"><BiMessageRoundedDots className="text-xl" /><span className="text-lg font-medium">Natural Language Processing</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-rose-400 transition-colors"><BiBot className="text-xl" /><span className="text-lg font-medium">Generative AI</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-violet-400 transition-colors"><BiLayer className="text-xl" /><span className="text-lg font-medium">Deep Learning</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-cyan-400 transition-colors"><BiSearchAlt className="text-xl" /><span className="text-lg font-medium">RAG Systems</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-amber-400 transition-colors"><BiCamera className="text-xl" /><span className="text-lg font-medium">Computer Vision</span></div> },
    { node: <div className="flex items-center gap-2 text-white/50 hover:text-sky-400 transition-colors"><BiLineChart className="text-xl" /><span className="text-lg font-medium">Predictive Analytics</span></div> },
];

const Concepts = () => {
    return (
        <section className="py-12 border-b border-white/[0.05] relative z-10">
            <div className="container mx-auto px-6 mb-8 text-center">
                <h3 className="text-sm uppercase tracking-widest text-white/30 font-semibold">Core Competencies</h3>
            </div>
            <div className="w-full overflow-hidden mask-linear-gradient">
                <LogoLoop
                    logos={concepts}
                    speed={40}
                    direction="left"
                    gap={60}
                    pauseOnHover={true}
                    logoHeight={40}
                />
            </div>
        </section>
    );
};

export default Concepts;
