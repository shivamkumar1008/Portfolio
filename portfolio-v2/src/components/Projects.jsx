import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const projects = [
    {
        title: "Document Q&A Chatbot (RAG System)",
        desc: "Retrieval-augmented chatbot for PDFs and documents. Built using LangChain and Gemini for semantic search and generation.",
        tech: "Python · LangChain · Gemini · ChromaDB",
        link: "https://github.com/shivamkumar1008/Document-QA-Chatbot"
    },
    {
        title: "Face Movement Detector",
        desc: "Real-time posture and facial movement monitoring system designed to detect suspicious activity during online assessments.",
        tech: "Python · TensorFlow · OpenCV · MoveNet",
        link: "https://github.com/shivamkumar1008/Face-Mov-Dec"
    },
    {
        title: "AI-based Adaptive Testing System",
        desc: "An intelligent testing system that dynamically adjusts question difficulty based on user performance using LLMs.",
        tech: "Python · Gemini API · LangChain",
        link: "https://github.com/shivamkumar1008"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-10 md:py-16">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="text-sm uppercase tracking-widest text-white/40 font-semibold mb-12">Selected Projects</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project, idx) => (
                            <a
                                key={idx}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 md:p-8 hover:bg-white/[0.05] hover:border-white/[0.15] transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                                        {project.title}
                                    </h4>
                                    <FiArrowUpRight className="text-white/40 text-xl group-hover:text-indigo-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>
                                <p className="text-white/60 mb-6 leading-relaxed">
                                    {project.desc}
                                </p>
                                <div className="text-xs font-mono text-white/40 uppercase tracking-wide">
                                    {project.tech}
                                </div>
                            </a>
                        ))}
                    </div>

                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
