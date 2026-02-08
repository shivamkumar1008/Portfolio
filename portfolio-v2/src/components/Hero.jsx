import React from 'react';
import { HeroGeometric } from './ui/shape-landing-hero';

const Hero = () => {
    return (
        <section id="hero">
            <HeroGeometric
                badge="Computer Science Engineer"
                title1="Hi, I'm Shivam Kumar."
                title2="AI & ML Developer"
                description="I build intelligent systems using Machine Learning and Generative AI. Passionate about turning complex data into actionable insights."
            />
        </section>
    );
};

export default Hero;
