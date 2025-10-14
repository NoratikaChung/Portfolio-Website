import React from 'react';

const SkillBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="bg-secondary border border-border-color text-text-primary text-sm font-medium mr-2 mb-2 px-3 py-1 rounded-full dark:bg-[#161B22] dark:border-[#30363D] dark:text-[#C9D1D9]">
    {children}
  </span>
);

const About: React.FC = () => {
  const skills = [
    'JavaScript', 'Python', 'C++', 'TypeScript', 'C#', 'Java', 'Bash', 'HTML', 'CSS',
    'React.js', 'React Native', 'Angular', 'ASP.NET',
    'MySQL', 'MongoDB', 'Firebase', 'Oracle DB',
    'Microsoft Azure', 'AWS', 'Oracle Cloud',
    'Docker', 'CI/CD', 'Git', 'Agile/Scrum'
  ];

  return (
    <section id="about" className="py-20 animate-fade-in-up" style={{ animationDelay: '200ms', opacity: 0 }}>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-12 items-start ">
        <div className="md:col-span-2">
            <img src="https://private-user-images.githubusercontent.com/101931866/501056206-b4bd9648-6af2-4e06-a322-8303e9bc2eca.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjA0NjA0OTYsIm5iZiI6MTc2MDQ2MDE5NiwicGF0aCI6Ii8xMDE5MzE4NjYvNTAxMDU2MjA2LWI0YmQ5NjQ4LTZhZjItNGUwNi1hMzIyLTgzMDNlOWJjMmVjYS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDE0JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAxNFQxNjQzMTZaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT03NDhjZDVlZWUzYjcyYjkwYmRjZTY3ZDdjNGJhN2QwYWE1OGVmYjIzYjVkODNjNjk0ZGFkZDYyZWE1MTI5MTJhJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.HyS5xA9i8VSEIKuOiZFok0ANqHV6iQCz97bMieZJWBM" alt="Noratika Chung" className="rounded-lg w-full shadow-lg" />
        </div>
        <div className="md:col-span-3">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-text-secondary text-lg mb-6 leading-relaxed dark:text-[#8B949E]">
              I'm a passionate full-stack developer with a knack for creating dynamic and user-friendly web and mobile applications. With a strong foundation in both front-end and back-end technologies, from modern JavaScript frameworks to cloud platforms, I enjoy bringing ideas to life from concept to deployment.
            </p>
            <p className="text-text-secondary text-lg leading-relaxed dark:text-[#8B949E]">
              I thrive in agile and collaborative environments and am always eager to learn new technologies to build better, faster, and more efficient software. Currently pursuing a Bachelor's in Software Engineering at Universiti Sains Malaysia.
            </p>
          </div>
          <div className="flex flex-wrap mt-8">
            {skills.map(skill => <SkillBadge key={skill}>{skill}</SkillBadge>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;