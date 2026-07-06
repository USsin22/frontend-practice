import React from 'react';
import { MapPin, Folder } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="min-h-screen py-20 bg-blur flex flex-col md:flex-row items-center justify-center gap-10">
      <div className="flex-1 flex justify-center items-center" data-aos="fade-right">
        <img 
          src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
          alt="Yassine Benhadi" 
          className="rounded-2xl w-4/5 max-w-md h-auto object-cover shadow-xl" 
        />
      </div>
      <div className="flex-1 max-w-2xl text-white p-5" data-aos="fade-left">
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <p className="text-gray-400 mb-6">Get to know more about my journey and passion for development</p>
        <h3 className="text-4xl md:text-5xl font-extrabold mb-6">Full Stack Developer Student</h3>
        <p className="text-lg md:text-xl text-[var(--color-tertiary)] mb-6">
          I'm Yassine Benhadi, a first-year student in digital development. I'm learning how to build websites and applications from the ground up—both front-end and back-end. I enjoy turning ideas into real projects and constantly improving my skills. My goal is to grow as a full stack developer and create clean, functional, and creative web experiences.
        </p>
            
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="flex items-center gap-3" data-aos="fade-up" data-aos-delay="100">
            <span className="text-[var(--color-primary)] text-3xl">
              <MapPin className="w-7 h-7" />
            </span>
            <div>
              <span className="font-bold">Location</span><br />
              <span className="text-gray-300">Casablanca, Morocco</span>
            </div>
          </div>
          <div className="flex items-center gap-3" data-aos="fade-up" data-aos-delay="200">
            <span className="text-[var(--color-primary)] text-3xl">
              <Folder className="w-7 h-7" />
            </span>
            <div>
              <span className="font-bold">Projects</span><br />
              <span className="text-gray-300">5+ Completed</span>
            </div>
          </div>
        </div>
        <a 
          href="#contact" 
          className="inline-block px-8 py-3 rounded-lg bg-[var(--color-secondary)] text-white font-semibold text-lg hover:bg-[var(--color-tertiary)] transition-colors" 
          data-aos="fade-up" 
          data-aos-delay="300"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};