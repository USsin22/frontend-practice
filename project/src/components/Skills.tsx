import React from 'react';

export const Skills: React.FC = () => {
  const skills = [
    { name: 'Full Stack', imageUrl: 'https://cdn-icons-png.flaticon.com/512/1183/1183672.png', rotate: 5 },
    { name: 'Database', imageUrl: 'https://cdn-icons-png.flaticon.com/512/148/148825.png', rotate: 25 },
    { name: 'DevOps', imageUrl: 'https://cdn-icons-png.flaticon.com/512/6295/6295417.png', rotate: 35 },
    { name: 'Vibe Coding', imageUrl: 'https://cdn-icons-png.flaticon.com/512/3940/3940056.png', rotate: 15 }
  ];

  return (
    <section id="skills" className="min-h-screen py-20 bg-blur">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">My Skills</h2>
        <p className="text-gray-400 mb-12 text-center max-w-2xl mx-auto">
          Explore the technologies and tools I work with to bring ideas to life
        </p>
        
        <div className="flex justify-center">
          <div className="glass-container">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="glass" 
                data-text={skill.name}
                style={{ '--rotate': skill.rotate } as React.CSSProperties}
              >
                <img src={skill.imageUrl} alt={skill.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};