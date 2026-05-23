import { useEffect, useRef, useState } from 'react';
import { 
  Code2, 
  Server, 
  Shield, 
  Brain, 
  Cloud, 
  Database,
  GitBranch,
  Terminal
} from 'lucide-react';

const Skills = () => {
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

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code2,
      skills: [
        { name: 'React / Next.js', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'HTML5 / CSS3', level: 92 },
      ],
    },
    {
      title: 'Backend Development',
      icon: Server,
      skills: [
        { name: 'Node.js / Express', level: 88 },
        { name: 'Python / Django', level: 82 },
        { name: 'REST APIs / GraphQL', level: 85 },
        { name: 'Microservices', level: 78 },
      ],
    },
    {
      title: 'Cybersecurity',
      icon: Shield,
      skills: [
        { name: 'Penetration Testing', level: 80 },
        { name: 'Security Auditing', level: 82 },
        { name: 'Threat Modeling', level: 75 },
        { name: 'SIEM Tools', level: 70 },
      ],
    },
    {
      title: 'Machine Learning',
      icon: Brain,
      skills: [
        { name: 'Python / TensorFlow', level: 75 },
        { name: 'Data Analysis', level: 78 },
        { name: 'Neural Networks', level: 70 },
        { name: 'NLP', level: 68 },
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      skills: [
        { name: 'AWS Services', level: 82 },
        { name: 'Docker / Kubernetes', level: 78 },
        { name: 'CI/CD Pipelines', level: 80 },
        { name: 'Terraform / IaC', level: 75 },
      ],
    },
    {
      title: 'Database & Tools',
      icon: Database,
      skills: [
        { name: 'PostgreSQL / MongoDB', level: 85 },
        { name: 'Redis', level: 75 },
        { name: 'Git / GitHub', level: 90 },
        { name: 'Linux / Bash', level: 82 },
      ],
    },
  ];

  const additionalSkills = [
    { icon: GitBranch, name: 'Version Control', items: ['Git', 'GitHub', 'GitLab'] },
    { icon: Terminal, name: 'Scripting', items: ['Bash', 'Python', 'PowerShell'] },
    { icon: Cloud, name: 'Platforms', items: ['AWS', 'Vercel', 'Netlify'] },
    { icon: Database, name: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">
            Technical Skills
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2 mb-4">
            My <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit built over 2+ years of hands-on experience 
            across multiple domains of software engineering.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`p-6 rounded-2xl glass border border-white/5 transition-all duration-700 hover:border-purple-500/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${0.2 + categoryIndex * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="font-heading font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-gray-300">{skill.name}</span>
                      <span className="text-sm text-purple-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all duration-1000 ease-out ${
                          isVisible ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${0.5 + categoryIndex * 0.1 + skillIndex * 0.05}s`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div
          className={`mt-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '0.8s' }}
        >
          <h3 className="font-heading font-semibold text-xl text-white text-center mb-8">
            Additional Tools & Technologies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {additionalSkills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-xl glass border border-white/5 text-center group hover:border-purple-500/30 transition-all duration-300"
              >
                <skill.icon className="w-6 h-6 text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-sm font-medium text-white mb-2">{skill.name}</div>
                <div className="flex flex-wrap justify-center gap-1">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div
          className={`mt-16 text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '1s' }}
        >
          <div className="inline-flex items-center gap-4 p-4 rounded-xl glass border border-purple-500/20">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <div className="text-left">
              <div className="text-sm text-gray-400">Certifications</div>
              <div className="text-white font-medium">
                AWS Cloud Practitioner • CompTIA Security+ • Google Cloud Fundamentals
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
