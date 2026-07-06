import React, { useEffect, useState } from 'react';
import { ArrowRight, Monitor, Server, Code2, Database } from 'lucide-react';

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="pt-32 pb-20 md:min-h-screen flex flex-col justify-center">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          {/* Left column - Text Content */}
          <div className={`md:w-1/2 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <p className="text-[var(--color-second)] text-lg font-medium mb-4">Hi there, I'm</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="block">Yassine</span>
              <span className="block">Benhadi</span>
            </h1>
            <div className="bg-gradient-to-r from-[var(--color-first)] to-[var(--color-second)] h-1 w-20 mb-6"></div>
            <h2 className="text-2xl md:text-3xl text-gray-300 font-semibold mb-6">
              Full Stack Developer
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg">
              I build exceptional digital experiences that combine elegant front-end interfaces with powerful back-end solutions. Passionate about clean code and user-centered design.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="btn btn-primary">
                View My Work
                <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </a>
              <a href="#contact" className="btn btn-outline">Get In Touch</a>
            </div>
          </div>

          {/* Right column - Hero Image/Animation */}
          <div className={`md:w-1/2 mt-12 md:mt-0 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute -z-10 w-full h-full rounded-full bg-gradient-to-r from-[var(--color-first)] to-[var(--color-second)] opacity-20 blur-3xl"></div>
              <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xs text-gray-400">Yassine's Terminal</div>
                </div>

                <div className="text-sm font-mono">
                  <p className="text-green-400 mb-1"># Initializing developer profile...</p>
                  <p className="text-gray-300 mb-1"><span className="text-[var(--color-first)]">$</span> Loading skills</p>
                  <div className="flex items-center text-gray-300 mb-1">
                    <Monitor className="w-4 h-4 mr-2 text-[var(--color-second)]" />
                    <span>Frontend: React, Vue, Angular</span>
                  </div>
                  <div className="flex items-center text-gray-300 mb-1">
                    <Server className="w-4 h-4 mr-2 text-[var(--color-second)]" />
                    <span>Backend: Node.js, Django, Laravel</span>
                  </div>
                  <div className="flex items-center text-gray-300 mb-1">
                    <Database className="w-4 h-4 mr-2 text-[var(--color-second)]" />
                    <span>Database: MongoDB, PostgreSQL, MySQL</span>
                  </div>
                  <div className="flex items-center text-gray-300 mb-3">
                    <Code2 className="w-4 h-4 mr-2 text-[var(--color-second)]" />
                    <span>Languages: JavaScript, Python, PHP</span>
                  </div>
                  <p className="text-gray-300 mb-1"><span className="text-[var(--color-first)]">$</span> Status: Ready for new projects</p>
                  <p className="text-green-400">// Let's build something amazing together!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;