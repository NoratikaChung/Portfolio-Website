import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center animate-fade-in-up mb-20">
      <div className="max-w-3xl">
        <img
          src="https://private-user-images.githubusercontent.com/101931866/501054392-e67c37e8-b8aa-4bb0-943a-1dffadf09c25.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjA0NjAyODEsIm5iZiI6MTc2MDQ1OTk4MSwicGF0aCI6Ii8xMDE5MzE4NjYvNTAxMDU0MzkyLWU2N2MzN2U4LWI4YWEtNGJiMC05NDNhLTFkZmZhZGYwOWMyNS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDE0JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAxNFQxNjM5NDFaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT03YWNkMDg5YmE0MzNkYzEzZjZmYTM4NjFkOTAxMmYwYTkxZThhOTBhYmYwZDk0ODE1Yjg5OGQzMjEyMzFjMTM3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.oXLMVx1LnWbPNTR8IoONS9D11vV4BH0RhNjrma7-Fc8"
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
          I build scalable and elegant web & mobile applications.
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