import React, { useEffect, useRef } from 'react';
import { BookOpen, Code, Target, Users } from 'lucide-react';

const Students: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('appear');
          }
        });
      },
      { threshold: 0.1 }
    );

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el) => observer.observe(el));

    return () => {
      fadeElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const resources = [
    {
      title: "Web Development Fundamentals",
      description: "Master HTML, CSS, and JavaScript with practical exercises and projects.",
      icon: <Code className="w-10 h-10 text-[var(--color-second)]" />,
      link: "#"
    },
    {
      title: "Full Stack Bootcamp",
      description: "An intensive program covering both frontend and backend development.",
      icon: <BookOpen className="w-10 h-10 text-[var(--color-second)]" />,
      link: "#"
    },
    {
      title: "Career Mentorship",
      description: "One-on-one guidance to help you navigate your tech career journey.",
      icon: <Target className="w-10 h-10 text-[var(--color-second)]" />,
      link: "#"
    },
    {
      title: "Developer Community",
      description: "Join a supportive network of peers, mentors, and industry professionals.",
      icon: <Users className="w-10 h-10 text-[var(--color-second)]" />,
      link: "#"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Frontend Developer",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      text: "Yassine's mentorship transformed my career. His teaching style makes complex concepts accessible, and his practical approach ensured I was job-ready by the end of the program."
    },
    {
      name: "Michael Chen",
      role: "Full Stack Engineer",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      text: "The Full Stack Bootcamp was intense but incredibly rewarding. Yassine's hands-on guidance and real-world projects gave me the confidence to build complete applications from scratch."
    },
    {
      name: "Aisha Patel",
      role: "Software Developer",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      text: "What sets Yassine apart is his ability to explain complex topics in simple terms. His mentorship went beyond coding—he taught me how to think like a developer and solve problems efficiently."
    }
  ];

  return (
    <section id="students" ref={sectionRef} className="py-20 bg-gray-900 bg-opacity-30">
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center mb-16">For Students</h2>
        
        <div className="max-w-5xl mx-auto">
          <div className="fade-in mb-14">
            <p className="text-center text-gray-300 max-w-3xl mx-auto text-lg">
              Dedicated to helping aspiring developers master full stack development through structured learning programs, hands-on projects, and personalized mentorship.
            </p>
          </div>
          
          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {resources.map((resource, index) => (
              <div 
                key={index} 
                className="fade-in bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 transition-all duration-300 hover:transform hover:translate-y-[-8px] hover:shadow-xl"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-4">{resource.icon}</div>
                <h3 className="text-xl font-bold mb-3">{resource.title}</h3>
                <p className="text-gray-400 mb-4">{resource.description}</p>
                <a 
                  href={resource.link} 
                  className="text-[var(--color-first)] hover:text-[var(--color-second)] font-medium transition-colors inline-flex items-center"
                >
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
          
          {/* Learning Path */}
          <div className="fade-in mb-20">
            <h3 className="text-2xl font-bold text-center mb-10">Your Learning Journey</h3>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[var(--color-first)] to-[var(--color-second)]"></div>
              
              {/* Timeline items */}
              <div className="space-y-12">
                {[
                  { 
                    title: "Fundamentals", 
                    description: "Build a solid foundation with HTML, CSS, JavaScript, and programming basics.",
                    duration: "4 weeks"
                  },
                  { 
                    title: "Frontend Development", 
                    description: "Master React, state management, API integration, and responsive design.",
                    duration: "6 weeks"
                  },
                  { 
                    title: "Backend Development", 
                    description: "Learn Node.js, Express, databases, and server-side architecture.",
                    duration: "6 weeks"
                  },
                  { 
                    title: "Full Stack Projects", 
                    description: "Apply your skills to build complete applications with mentorship and code reviews.",
                    duration: "8 weeks"
                  }
                ].map((step, index) => (
                  <div 
                    key={index} 
                    className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-[var(--color-first)]"></div>
                    
                    {/* Content */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                        <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                        <p className="text-gray-400 mb-2">{step.description}</p>
                        <span className="inline-block px-3 py-1 bg-[var(--color-first)] bg-opacity-20 text-[var(--color-first)] rounded-full text-sm">
                          {step.duration}
                        </span>
                      </div>
                    </div>
                    
                    {/* Empty space for the other side */}
                    <div className="w-5/12"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Testimonials */}
          <div className="fade-in">
            <h3 className="text-2xl font-bold text-center mb-10">Student Testimonials</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index} 
                  className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-300">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Students;