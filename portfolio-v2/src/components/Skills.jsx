import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Languages & Core",
        items: [
            { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
            { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
            { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" }
        ]
    },
    {
        category: "AI / Machine Learning",
        items: [
            { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
            { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
            { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
            { name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
            { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
            { name: "LangChain", icon: "https://upload.wikimedia.org/wikipedia/commons/6/60/LangChain_Logo.svg" }
        ]
    },
    {
        category: "Tools & Platforms",
        items: [
            { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
            { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
            { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
            { name: "Jupyter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original-wordmark.svg" }
        ]
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-10 md:py-16">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="text-sm uppercase tracking-widest text-white/40 font-semibold mb-12">Tech Stack</h3>

                    <div className="space-y-12">
                        {skillsData.map((category, idx) => (
                            <div key={idx}>
                                <h4 className="text-sm font-semibold text-white/60 mb-6 uppercase tracking-wider">{category.category}</h4>
                                {category.isTags ? (
                                    <div className="flex flex-wrap gap-4">
                                        {category.items.map((item, i) => (
                                            <span key={i} className="bg-white/[0.03] text-white/70 px-4 py-2 rounded-full text-sm hover:bg-indigo-500/20 hover:text-indigo-200 transition-colors border border-white/[0.08] cursor-default">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                        {category.items.map((skill) => (
                                            <motion.div
                                                key={skill.name}
                                                whileHover={{ y: -5 }}
                                                className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-6 flex flex-col items-center justify-center gap-4 transition-all hover:bg-white/[0.05] hover:border-white/[0.15] hover:shadow-lg hover:shadow-indigo-500/10 group"
                                            >
                                                <img src={skill.icon} alt={skill.name} className="w-16 h-16 object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" />
                                                <span className="text-sm text-white/60 font-medium group-hover:text-white transition-colors">{skill.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
