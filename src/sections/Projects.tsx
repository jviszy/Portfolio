import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: 'Intern Alley',
      category: 'Full Stack Development',
      description: 'A dedicated internship marketplace platform that connects aspiring interns with companies offering relevant positions. Features user authentication, profile management, job listings, and application tracking - bridging the gap between talent and opportunity.',
      image: '/images/project-intern-app.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Authentication', 'REST API'],
      liveUrl: 'https://intern-alley-intern-app-7rua.vercel.app/',
      githubUrl: 'https://github.com/jviszy/intern-alley',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Savory Bites Restaurant',
      category: 'Full Stack Development',
      description: 'A modern restaurant website featuring an interactive digital menu with category filtering, WhatsApp-based ordering system, and a sleek dark-themed UI. Designed to enhance the dining experience with easy navigation and direct customer engagement.',
      image: '/images/project-restaurant.png',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp API'],
      liveUrl: 'https://resturant-website-three-beta.vercel.app/',
      githubUrl: 'https://github.com/jviszy/Resturant-website',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Admin Dashboard',
      category: 'Full Stack Development',
      description: 'A comprehensive admin dashboard with secure authentication, real-time data visualization using charts and graphs, booking management system, and a responsive sidebar navigation. Built with demo credentials for easy testing and evaluation.',
      image: '/images/project-dashboard.png',
      technologies: ['React', 'Node.js', 'Authentication', 'Charts', 'Responsive Design'],
      liveUrl: 'https://admin-dashboard-navy-kappa-42.vercel.app/',
      githubUrl: 'https://github.com/jviszy/admin-dashboard',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Abuja Prime Properties',
      category: 'Full Stack Development',
      description: 'A premium real estate listing platform showcasing properties in Abuja with stunning image galleries, WhatsApp integration for inquiries, and smooth scroll animations. Entirely designed and built using a mobile phone, demonstrating adaptability and skill.',
      image: '/images/project-abuja-prime.png',
      technologies: ['React', 'Tailwind CSS', 'WhatsApp API', 'Mobile-First', 'Animations'],
      liveUrl: 'https://abujaprime.vercel.app/',
      githubUrl: '',
      hasLive: true,
      hasGithub: false,
    },
    {
      title: 'Business Website',
      category: 'Frontend Development',
      description: 'A professional corporate website designed to establish a strong online presence. Features service showcases, client testimonials, contact forms, and engaging Framer Motion animations. Fully responsive design ensures a seamless experience across all devices.',
      image: '/images/project-business.png',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Responsive Design'],
      liveUrl: 'https://business-website-ruddy-theta.vercel.app/',
      githubUrl: 'https://github.com/jviszy/Business-Website',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Luxe Estates',
      category: 'Full Stack Development',
      description: 'A luxury real estate platform featuring advanced property search, detailed listing pages with image carousels, contact forms for inquiries, and an elegant UI tailored for high-end property showcasing. Backend-powered with database integration.',
      image: '/images/project-luxe-estate.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'REST API'],
      liveUrl: 'https://luxe-estates-weld.vercel.app/',
      githubUrl: 'https://github.com/jviszy/luxe-estates',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Barbershop Site',
      category: 'Frontend Development',
      description: 'A stylish barbershop website with an appointment booking system, service price lists, image gallery showcasing haircuts, and contact information. Features a modern dark aesthetic with smooth CSS transitions and animations for an immersive experience.',
      image: '/images/project-barbershop.png',
      technologies: ['React', 'Tailwind CSS', 'CSS Animations', 'Responsive Design'],
      liveUrl: 'https://babershop-site.vercel.app/',
      githubUrl: 'https://github.com/jviszy/babershop-site',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Healthcare ML Model',
      category: 'Machine Learning',
      description: 'An advanced machine learning healthcare model designed for disease prediction and treatment recommendations. Utilizes cutting-edge algorithms to analyze patient data, identify patterns, and predict potential health outcomes with high accuracy.',
      image: '/images/project-healthcare.png',
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'Data Analysis'],
      liveUrl: '',
      githubUrl: 'https://github.com/jviszy/Healthcare-Model-DTS',
      hasLive: false,
      hasGithub: true,
    },
    {
      title: 'WACID',
      category: 'Full Stack Development',
      description: 'A dedicated project built to solve specific business problems. Features an intuitive user interface and a robust backend.',
      image: '/images/project-cloud.jpg',
      technologies: ['React', 'Node.js', 'Tailwind CSS'],
      liveUrl: '',
      githubUrl: 'https://github.com/jviszy/WACID',
      hasLive: false,
      hasGithub: true,
    },
    {
      title: 'Pulse',
      category: 'Full Stack Development',
      description: 'A monorepo structure containing a full-stack application. Designed for scale and maintainability.',
      image: '/images/project-ml.jpg',
      technologies: ['React', 'Node.js', 'Monorepo'],
      liveUrl: '',
      githubUrl: 'https://github.com/jviszy/pulse-monorepo',
      hasLive: false,
      hasGithub: true,
    },
    {
      title: 'Booking System',
      category: 'Web Application',
      description: 'A comprehensive booking system with a dedicated client-side application. Makes scheduling and managing appointments easy.',
      image: '/images/project-ecommerce.jpg',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: '',
      githubUrl: 'https://github.com/jviszy/booking-system',
      hasLive: false,
      hasGithub: true,
    },
    {
      title: 'Checkmate',
      category: 'Frontend Development',
      description: 'An interactive web application designed with user experience in mind. Offers seamless navigation and performance.',
      image: '/images/project-security.jpg',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: '',
      githubUrl: 'https://github.com/jviszy/checkmate',
      hasLive: false,
      hasGithub: true,
    },
    {
      title: 'Futrix Robotics',
      category: 'Web Application',
      description: 'A cutting-edge robotics platform showcasing technical prowess and innovative solutions in the robotics domain.',
      image: '/images/project-cloud.jpg',
      technologies: ['React', 'JavaScript', 'Tailwind CSS'],
      liveUrl: '',
      githubUrl: 'https://github.com/jviszy/futrix-robotics',
      hasLive: false,
      hasGithub: true,
    },
    {
      title: 'Photography Studio',
      category: 'Frontend Development',
      description: 'A visually stunning photography studio website to showcase portfolios, galleries, and services with a modern design.',
      image: '/images/project-ecommerce.jpg',
      technologies: ['React', 'Tailwind CSS', 'Animations'],
      liveUrl: 'https://photography-studio-taupe.vercel.app/',
      githubUrl: 'https://github.com/jviszy/photography-studio',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Crestwood Academy',
      category: 'Web Application',
      description: 'Premium private school website & SaaS portal demo.',
      image: '/images/project-cloud.jpg',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://crestwood-academy.vercel.app/',
      githubUrl: 'https://github.com/jviszy/crestwood-academy',
      hasLive: true,
      hasGithub: true,
    },
    {
      title: 'Veloxa Logistics',
      category: 'Web Application',
      description: 'Premium enterprise logistics website, tracking/quote tools & SaaS operations portal.',
      image: '/images/project-ecommerce.jpg',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://veloxa-logistics.vercel.app/',
      githubUrl: 'https://github.com/jviszy/veloxa-logistics',
      hasLive: true,
      hasGithub: true,
    },
  ];

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div>
            <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl">
              A collection of real-world projects built for clients and personal development. 
              Click any project to view the live site or source code.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div
            className={`flex gap-3 mt-6 lg:mt-0 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <Button
              variant="outline"
              size="icon"
              className="border-purple-500/30 text-white hover:bg-purple-500/20"
              onClick={prevProject}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="border-purple-500/30 text-white hover:bg-purple-500/20"
              onClick={nextProject}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Projects Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div
                    className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
                  >
                    {/* Image */}
                    <div className="relative group">
                      <div className="absolute -inset-4 bg-gradient-to-br from-purple-600/20 to-purple-800/10 rounded-2xl transform rotate-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative rounded-xl overflow-hidden border border-white/10 group-hover:border-purple-500/30 transition-colors">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
                      </div>
                    </div>

                    {/* Content */}
                    <div>
                      <span className="text-purple-400 text-sm font-medium">
                        {project.category}
                      </span>
                      <h3 className="font-heading font-bold text-2xl lg:text-3xl text-white mt-2 mb-4">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 text-sm rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        {project.hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition-colors"
                          >
                            <ExternalLink className="mr-2 w-4 h-4" />
                            Live Site
                          </a>
                        )}
                        {project.hasGithub && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-colors"
                          >
                            <Github className="mr-2 w-4 h-4" />
                            View Code
                          </a>
                        )}
                        {!project.hasLive && !project.hasGithub && (
                          <span className="text-gray-500 text-sm italic">Coming Soon</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'w-8 bg-purple-500'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Projects Link */}
        <div
          className={`text-center mt-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <a
            href="https://github.com/jviszy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
          >
            View all projects on GitHub
            <Github className="ml-2 w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
