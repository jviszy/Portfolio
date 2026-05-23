import { useEffect, useRef, useState } from 'react';
import { Code, Shield, Brain, Cloud, ArrowRight } from 'lucide-react';

const Expertise = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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

  const expertiseAreas = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'Building end-to-end web applications with modern technologies. From responsive frontends to scalable backends, I deliver complete solutions.',
      technologies: ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'MongoDB'],
      color: 'from-blue-500/20 to-purple-500/20',
    },
    {
      icon: Shield,
      title: 'Cybersecurity Analysis',
      description: 'Implementing security best practices and conducting vulnerability assessments to protect applications and infrastructure from threats.',
      technologies: ['Penetration Testing', 'Security Audits', 'OWASP', 'SIEM', 'Threat Modeling'],
      color: 'from-green-500/20 to-emerald-500/20',
    },
    {
      icon: Brain,
      title: 'Machine Learning',
      description: 'Developing intelligent systems using cutting-edge ML algorithms. From data preprocessing to model deployment, I bring AI to life.',
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'Neural Networks', 'NLP'],
      color: 'from-purple-500/20 to-pink-500/20',
    },
    {
      icon: Cloud,
      title: 'Cloud Architecture',
      description: 'Designing and implementing cloud-native solutions that scale. Expert in AWS services and infrastructure as code.',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Serverless'],
      color: 'from-orange-500/20 to-red-500/20',
    },
  ];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">
            What I Do
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2 mb-4">
            My <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Combining multiple disciplines to deliver comprehensive solutions 
            that are secure, scalable, and intelligent.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {expertiseAreas.map((area, index) => (
            <div
              key={area.title}
              className={`group relative p-8 rounded-2xl glass border border-white/5 overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              } ${hoveredCard === index ? 'border-purple-500/30 glow-purple' : ''}`}
              style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${area.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
                  <area.icon className="w-7 h-7 text-purple-400" />
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {area.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {area.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {area.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Learn more link */}
                <a
                  href="#projects"
                  className="inline-flex items-center text-sm text-purple-400 hover:text-purple-300 transition-colors group/link"
                >
                  View Projects
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Holographic effect overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <p className="text-gray-400 mb-4">
            Looking for a custom solution?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-400 hover:bg-purple-600/30 hover:text-purple-300 transition-all"
          >
            Let's Discuss Your Project
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
