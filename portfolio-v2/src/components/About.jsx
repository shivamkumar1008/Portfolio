import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-12 md:py-16">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl"
                >
                    <h3 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-6">About Me</h3>

                    <div className="space-y-6 text-lg md:text-xl text-slate-300 font-light leading-relaxed">
                        <p>
                            I am a Computer Science Engineering student passionate about the intersection of <strong className="text-sky-400 font-semibold">Artificial Intelligence</strong> and software engineering. My journey involves building intelligent systems that solve real-world problems.
                        </p>
                        <p>
                            With a strong foundation in <strong className="text-purple-400 font-semibold">Generative AI</strong> and <strong className="text-emerald-400 font-semibold">Machine Learning</strong>, I enjoy translating complex data into actionable insights and creating seamless user experiences.
                        </p>
                        <p>
                            When I'm not coding, you can find me exploring the latest in LLMs, optimizing algorithms, or contributing to open-source AI projects.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
