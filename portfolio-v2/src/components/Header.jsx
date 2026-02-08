import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
    return (
        <header className="fixed top-0 w-full z-50 bg-[#030303]/80 backdrop-blur-md border-b border-white/[0.08]">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-5xl">
                <nav className="flex gap-8">
                    {['About', 'Projects', 'Experience', 'Contact'].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-white/60 hover:text-white transition-colors">
                            {item}
                        </a>
                    ))}
                </nav>
                <a
                    href="/Resume_new.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-transform hover:-translate-y-0.5"
                >
                    My Resume
                </a>
            </div>
        </header>
    );
};

export default Header;
