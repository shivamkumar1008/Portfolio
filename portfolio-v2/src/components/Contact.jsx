import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-12 lg:py-32 flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
            {/* Background Gradients */}

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-500/10 blur-[80px] md:blur-[120px] rounded-full -z-10" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 md:p-16 text-center shadow-2xl shadow-indigo-500/10 relative group"
                >
                    {/* Subtle glow on hover */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/5 via-transparent to-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
                            Let's Work Together
                        </span>
                    </h2>

                    <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
                        I am currently looking for <span className="text-white font-medium">internship opportunities</span> and full-time roles in AI/ML.
                        Have a project in mind or just want to say hi?
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 relative z-20">
                        <a
                            href="mailto:shivamhursh@gmail.com"
                            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-indigo-500 transition-all hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
                        >
                            Email Me
                        </a>
                        <a
                            href="https://www.linkedin.com/in/shivam-kumar-190208260/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-white/[0.05] border border-white/[0.08] text-white px-8 py-4 rounded-full font-medium hover:bg-white/[0.1] hover:border-white/[0.2] transition-all hover:scale-105 active:scale-95"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="https://github.com/shivamkumar1008"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-white/[0.05] border border-white/[0.08] text-white px-8 py-4 rounded-full font-medium hover:bg-white/[0.1] hover:border-white/[0.2] transition-all hover:scale-105 active:scale-95"
                        >
                            GitHub
                        </a>
                        <a
                            href="tel:+916200080587"
                            className="inline-flex items-center justify-center gap-2 bg-white/[0.05] border border-white/[0.08] text-white px-8 py-4 rounded-full font-medium hover:bg-white/[0.1] hover:border-white/[0.2] transition-all hover:scale-105 active:scale-95"
                        >
                            +91 6200080587
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
