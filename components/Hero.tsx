import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center animate-fade-in-up mb-20">
      <div className="max-w-3xl">
        <img
          src="../assets/hero-pic.png"
          alt="Noratika Chung Che Wei avatar"
          className="mx-auto mb-8 object-cover"
        />
        <h1 className="text-5xl md:text-7xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-accent to-blue-500 dark:from-[#58A6FF] dark:to-blue-400">
          Noratika Chung
        </h1>
        <p className="text-2xl md:text-3xl text-text-primary font-bold mb-6 dark:text-[#C9D1D9]">
          Full-Stack Software Engineer
        </p>
        <p className="text-lg md:text-xl text-text-secondary mb-8 dark:text-[#8B949E]">
          I build scalable and elegant web & mobile applications, turning complex problems into beautiful, intuitive digital solutions.
        </p>
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-accent text-white dark:text-[#0D1117] font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 dark:bg-[#58A6FF]"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;