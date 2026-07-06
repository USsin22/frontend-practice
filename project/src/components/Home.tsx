import React from 'react';

export const Home: React.FC = () => {
  return (
    <section id="home" className="relative h-screen">
      <div className="spline-container">
        {/* 3D Background using Spline */}
        <div
          dangerouslySetInnerHTML={{
            __html: `
              <spline-viewer 
                url="https://prod.spline.design/5vq4CsM6x8JC5-6p/scene.splinecode"
                style="width: 100%; height: 100vh; position: absolute; top: 0; left: 0; z-index: 0;"
              ></spline-viewer>
            `
          }}
        />
      </div>
      <div className="absolute inset-0 flex items-center m-5 z-10">
        <div className="text-left max-w-2xl">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to My Portfolio</h1>
          <p className="text-xl text-[var(--color-tertiary)] mb-2 font-semibold" data-aos="fade-up">Hi there, I'm</p>
          <h2 className="text-6xl font-extrabold text-white mb-2 leading-tight" data-aos="fade-up" data-aos-delay="100">
            Yassine <br /> Benhadi
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-purple-400 via-[var(--color-primary)] to-[var(--color-secondary)] mb-6" data-aos="fade-up" data-aos-delay="200"></div>
          <h3 className="text-3xl font-bold text-gray-200 mb-6" data-aos="fade-up" data-aos-delay="300">Full Stack Developer</h3>
          <p className="text-lg text-gray-300 max-w-xl" data-aos="fade-up" data-aos-delay="400">
            I build exceptional digital experiences that combine elegant front-end interfaces with powerful back-end solutions.<br />
            Passionate about clean code and user-centered design.
          </p>
        </div>
      </div>
    </section>
  );
};