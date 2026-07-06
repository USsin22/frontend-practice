import React from 'react';
import { Mail, Building2, MapPin, Instagram, Github, Linkedin, Mail as MailIcon } from 'lucide-react';

export const Contact: React.FC = () => {
  const socialButtons = [
    { icon: <Instagram className="w-5 h-5 group-hover:fill-[#171543] stroke-white duration-300" />, color: 'bg-purple-500', href: 'https://instagram.com' },
    { icon: <Github className="w-5 h-5 group-hover:fill-[#171543] stroke-white duration-300" />, color: 'bg-gray-800', href: 'https://github.com/yassinebenhadi' },
    { icon: <Linkedin className="w-5 h-5 group-hover:fill-[#171543] stroke-white duration-300" />, color: 'bg-blue-500', href: 'https://linkedin.com' },
    { icon: <MailIcon className="w-5 h-5 group-hover:fill-[#171543] stroke-white duration-300" />, color: 'bg-red-500', href: 'mailto:benhadiyassinee@gmail.com' }
  ];

  return (
    <section id="contact" className="py-16 bg-blur">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">Get In Touch</h2>
        <p className="text-gray-400 mb-12 text-center max-w-2xl mx-auto">
          Let's discuss your project or potential opportunities. I'm always open to new challenges and collaborations
        </p>
        
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="md:w-2/5" data-aos="fade-right" data-aos-delay="200">
            <div className="bg-gray-900 p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-primary)]/10 rounded-full text-[var(--color-primary)] mr-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <a 
                      href="mailto:benhadiyassinee@gmail.com" 
                      className="text-gray-300 font-medium hover:text-[var(--color-primary)] transition-colors"
                    >
                      benhadiyassinee@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-primary)]/10 rounded-full text-[var(--color-primary)] mr-4">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">University</p>
                    <p className="text-gray-300 font-medium">University of Technology</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-primary)]/10 rounded-full text-[var(--color-primary)] mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Location</p>
                    <p className="text-gray-300 font-medium">Casablanca, Morocco</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="text-gray-400 mb-4">Connect with me on social media:</p>
                <div className="flex items-center gap-4">
                  {socialButtons.map((button, index) => (
                    <div key={index} className="social-button">
                      <a href={button.href} target="_blank" rel="noopener noreferrer">
                        <button className="relative w-12 h-12 rounded-full group">
                          <div className={`floater w-full h-full absolute top-0 left-0 ${button.color} rounded-full duration-300 group-hover:-top-8 group-hover:shadow-2xl`}></div>
                          <div className="icon relative z-10 w-full h-full flex items-center justify-center border-2 border-current rounded-full">
                            {button.icon}
                          </div>
                        </button>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:w-3/5" data-aos="fade-left" data-aos-delay="300">
            <form className="bg-gray-900 p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:border-[var(--color-primary)] focus:ring-0 text-gray-300" 
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:border-[var(--color-primary)] focus:ring-0 text-gray-300" 
                    placeholder="Your email"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:border-[var(--color-primary)] focus:ring-0 text-gray-300" 
                  placeholder="Subject"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5}
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:border-[var(--color-primary)] focus:ring-0 text-gray-300" 
                  placeholder="Your message"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center whitespace-nowrap"
              >
                <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};