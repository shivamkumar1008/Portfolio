import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
    {
        role: "AI/ML Intern",
        company: "Bitrix Innovation Pvt. Ltd.",
        period: "Internship",
        desc: "Implemented interview cheating monitoring and behavior analysis systems. Detected attention shifts and abnormal movements, and analyzed candidate behavior patterns for integrity verification."
    },
    {
        role: "Data Science Intern",
        company: "Celebal Technologies",
        period: "Internship",
        desc: "Implemented topic modeling using LDA and K-Means clustering. Performed extensive text preprocessing and document similarity analysis on large datasets."
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-10 md:py-16">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="text-sm uppercase tracking-widest text-white/40 font-semibold mb-12">Experience</h3>

                    <div className="space-y-12 border-l-2 border-white/[0.08] ml-2 md:ml-6 pl-6 md:pl-8 relative">
                        {experiences.map((exp, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="relative"
                            >
                                <span className="absolute -left-[33px] md:-left-[41px] top-1 w-4 h-4 md:w-5 md:h-5 rounded-full bg-black border-[3px] md:border-4 border-indigo-500/50"></span>
                                <div className="mb-2">
                                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                    <span className="text-indigo-400 font-medium">{exp.company}</span>
                                </div>
                                <p className="text-white/60 max-w-2xl leading-relaxed">
                                    {exp.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
