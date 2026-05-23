import { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Mail, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  const stats = [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Completed', value: '10+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Certifications', value: '3+' },
  ];

  const details = [
    { icon: MapPin, label: 'Location', value: 'Nigeria' },
    { icon: Calendar, label: 'Experience', value: '2+ Years' },
    { icon: Mail, label: 'Email', value: 'olanipekun.obaloluwa@email.com' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-500/5 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">
            About Me
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
            Building the <span className="text-gradient">Future</span> with Code
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="relative">
              {/* Background shape */}
              <div className="absolute -inset-4 bg-gradient-to-br from-purple-600/20 to-purple-800/10 rounded-2xl transform rotate-3" />
              
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="/images/about-profile.jpg"
                  alt="About Olanipekun Obaloluwa"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 p-6 rounded-xl glass glow-purple">
                <div className="text-3xl font-bold text-white">2+</div>
                <div className="text-sm text-gray-400">Years of Excellence</div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '0.4s' }}
          >
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a passionate <span className="text-purple-400 font-medium">Software Engineer</span> with expertise 
                in building robust, scalable applications. My journey in tech has been driven by a 
                curiosity to understand how things work and a desire to create solutions that make 
                a real impact.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                With a strong foundation in <span className="text-white">full-stack development</span>, I specialize 
                in creating seamless user experiences backed by powerful server-side logic. My background 
                in <span className="text-white">cybersecurity</span> ensures that every application I build 
                is not just functional, but secure by design.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                Currently expanding my knowledge in <span className="text-white">Machine Learning</span>, 
                I'm exploring how AI can enhance traditional software solutions and create intelligent 
                systems that adapt and evolve.
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              {details.map((detail, index) => (
                <div
                  key={detail.label}
                  className={`p-4 rounded-lg glass transition-all duration-500 hover:bg-white/10 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${0.6 + index * 0.1}s` }}
                >
                  <detail.icon className="w-5 h-5 text-purple-400 mb-2" />
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{detail.label}</div>
                  <div className="text-sm text-white font-medium">{detail.value}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 mt-8 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '0.9s' }}
            >
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white magnetic-btn"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Obaloluwa_CV_didii (1).docx';
                  link.download = 'Obaloluwa_CV_didii (1).docx';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="mr-2 w-4 h-4" />
                Download CV
              </Button>
              <Button
                variant="outline"
                className="border-purple-500/30 text-white hover:bg-purple-500/10"
              >
                <ExternalLink className="mr-2 w-4 h-4" />
                View Portfolio
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '1s' }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl glass holographic group hover:border-purple-500/30 transition-all duration-300"
              style={{ transitionDelay: `${1.1 + index * 0.1}s` }}
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
