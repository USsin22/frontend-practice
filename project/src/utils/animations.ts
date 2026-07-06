// Utility function to handle animations when elements enter viewport
export const setupIntersectionObserver = () => {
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
};

// Animate skill bars
export const animateSkillBars = (container: Element) => {
  const progressBars = container.querySelectorAll('.progress-bar');
  progressBars.forEach((bar, index) => {
    setTimeout(() => {
      (bar as HTMLElement).style.width = `${(bar as HTMLElement).dataset.level}%`;
    }, 100 * index);
  });
};

// Smooth scroll to element
export const scrollToElement = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};