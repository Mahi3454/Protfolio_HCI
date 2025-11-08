import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, ExternalLink, Menu, X, ChevronUp, Code2, Terminal, Sparkles, Download, Sun, Moon, Search, Filter, Award, BookOpen, Users, Quote, TrendingUp, Trophy, Star, Calendar, MapPin, Briefcase } from 'lucide-react';

// SEO Meta Component
const SEOHead = () => {
  useEffect(() => {
    document.title = "Mahima Sonawane - Full-Stack Developer | Portfolio";
    const meta = [
      { name: "description", content: "Mahima Sonawane - Full-Stack Developer, ML Enthusiast, and UI Designer. VJTI Mumbai Computer Engineering student showcasing projects and skills." },
      { name: "keywords", content: "Mahima Sonawane, Full-Stack Developer, React, Python, VJTI, Web Development, Machine Learning" },
      { property: "og:title", content: "Mahima Sonawane - Portfolio" },
      { property: "og:description", content: "Full-Stack Developer | ML Enthusiast | UI Designer" },
    ];
    meta.forEach(({ name, property, content }) => {
      const element = document.createElement('meta');
      if (name) element.name = name;
      if (property) element.setAttribute('property', property);
      element.content = content;
      document.head.appendChild(element);
    });
  }, []);
  return null;
};

// Custom Cursor Component
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => setPosition({ x: e.clientX, y: e.clientY });
    const updateCursor = (e) => {
      const target = e.target;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON'
      );
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', updateCursor);
    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', updateCursor);
    };
  }, []);

  return (
    <motion.div
      className="fixed w-2 h-2 bg-blue-500 rounded-full pointer-events-none z-[9999]"
      animate={{ 
        x: position.x - 4, 
        y: position.y - 4, 
        scale: isPointer ? 2 : 1 
      }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    />
  );
};

// Interactive Particle Background
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;
    let mouse = { x: null, y: null, radius: 150 };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.vx -= Math.cos(angle) * force * 0.2;
          this.vy -= Math.sin(angle) * force * 0.2;
        }
      }

      draw() {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.6)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distance / 100})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      connectParticles();
      requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

// Loader Component
const Loader = ({ onComplete }) => {
  const [text, setText] = useState('');
  const fullText = '> Loading portfolio...';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        setTimeout(onComplete, 500);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      <div className="font-mono text-green-400 text-xl">
        {text}
        <span className="animate-pulse">_</span>
      </div>
    </motion.div>
  );
};

// Scroll to Top Button
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.pageYOffset > 300);
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-full shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronUp className="w-6 h-6 text-white" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Journey', 'Skills', 'Projects', 'Achievements', 'Contact'];

  return (
    <motion.nav
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md shadow-lg shadow-blue-900/20' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            className="text-xl font-bold text-blue-400 flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <Code2 className="w-6 h-6" />
            <span className="font-mono">&lt;MS /&gt;</span>
          </motion.div>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 text-gray-300 hover:text-blue-400 transition-colors relative group font-mono text-sm"
                whileHover={{ y: -2 }}
              >
                {item}
                <motion.span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"
                />
              </motion.a>
            ))}
          </div>

          <button className="md:hidden text-gray-300" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-md"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-4 py-3 text-gray-300 hover:text-blue-400 hover:bg-blue-900/20 transition-colors font-mono"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Typing Animation Hook
const useTypingAnimation = (texts, speed = 100) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((currentIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, texts, speed]);

  return displayText;
};

// Hero Section with Coding Theme
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const taglines = [
    'Full-Stack Developer',
    'ML Enthusiast',
    'UI Designer',
    'Problem Solver'
  ];

  const typedText = useTypingAnimation(taglines, 100);

  const codeSnippets = [
    'const dev = "Mahima";',
    'function createAwesome() {}',
    'import React from "react";',
    'npm install success',
    'git commit -m "portfolio"',
    'while(true) { code(); }',
    'console.log("Hello!");',
    '<Component />',
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {codeSnippets.map((code, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-500/10 font-mono text-sm md:text-base font-bold"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: -50,
              opacity: 0 
            }}
            animate={{ 
              y: typeof window !== 'undefined' ? window.innerHeight + 50 : 1000,
              opacity: [0, 0.3, 0.3, 0]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
          >
            {code}
          </motion.div>
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg border border-gray-700 shadow-2xl overflow-hidden"
        >
          <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-gray-400 text-xs font-mono ml-2">portfolio.jsx</span>
          </div>

          <div className="p-6 md:p-8 font-mono text-left">
            <div className="text-gray-500 text-sm mb-2">// Welcome to my digital space</div>
            <div className="flex items-start gap-2 mb-4">
              <span className="text-purple-400">const</span>
              <span className="text-blue-400">developer</span>
              <span className="text-gray-300">=</span>
              <span className="text-yellow-300">{'{'}</span>
            </div>
            <div className="ml-6 space-y-2">
              <div>
                <span className="text-emerald-400">name:</span>
                <span className="text-orange-300"> "Mahima Sonawane"</span>
                <span className="text-gray-500">,</span>
              </div>
              <div>
                <span className="text-emerald-400">role:</span>
                <span className="text-orange-300"> "</span>
                <span className="text-orange-300">{typedText}</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-orange-300"
                >
                  |
                </motion.span>
                <span className="text-orange-300">"</span>
                <span className="text-gray-500">,</span>
              </div>
              <div>
                <span className="text-emerald-400">location:</span>
                <span className="text-orange-300"> "VJTI, Mumbai"</span>
                <span className="text-gray-500">,</span>
              </div>
              <div>
                <span className="text-emerald-400">skills:</span>
                <span className="text-gray-300"> [</span>
                <span className="text-orange-300">"React"</span>
                <span className="text-gray-500">, </span>
                <span className="text-orange-300">"Python"</span>
                <span className="text-gray-500">, </span>
                <span className="text-orange-300">"ML"</span>
                <span className="text-gray-300">]</span>
                <span className="text-gray-500">,</span>
              </div>
              <div>
                <span className="text-emerald-400">passion:</span>
                <span className="text-orange-300"> "Building innovative solutions"</span>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-yellow-300">{'}'}</span>
              <span className="text-gray-500">;</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="font-mono">&lt; Let's Connect /&gt;</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="px-8 py-3 bg-gray-800 text-gray-200 rounded-lg font-semibold border border-gray-700 hover:border-blue-500 shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="font-mono">View Projects( )</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-500 font-mono text-sm flex flex-col items-center gap-2"
          >
            <span className="text-xs">scroll down</span>
            <ChevronUp className="w-5 h-5 rotate-180" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Journey Section
const Journey = () => {
  const milestones = [
    {
      year: '2023',
      title: 'Started BTech Journey',
      institution: 'VJTI Mumbai',
      description: 'Bachelor of Technology in Computer Engineering',
      details: 'CPI: 8.01 | Relevant coursework in DSA, Software Engineering, DBMS',
      icon: BookOpen
    },
    {
      year: '2024',
      title: 'Leadership Roles',
      institution: 'VJTI Mumbai',
      description: 'Design Executive at DLA Club, Sector Rep at Rangawardhan',
      details: 'Led event execution and creative design projects',
      icon: Users
    },
    {
      year: '2025',
      title: 'Web Development Mentor',
      institution: 'COC WebGenesis',
      description: 'Mentored students in frontend development',
      details: 'Conducted sessions on HTML, CSS, JavaScript fundamentals',
      icon: Terminal
    },
    {
      year: '2025',
      title: 'Major Projects',
      institution: 'Various Hackathons',
      description: 'Built Travel Planner, Book-Karo, MathSolver',
      details: 'Full-stack development with AI/ML integration',
      icon: Code2
    },
  ];

  return (
    <section id="journey" className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          My <span className="text-blue-400">Journey</span>
        </motion.h2>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 hidden md:block" />

          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative mb-12 md:mb-20 flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="bg-gradient-to-br from-[#0a0f1f] to-[#0f1a2b] p-6 rounded-lg border border-blue-500/30 shadow-xl shadow-blue-900/20"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-5 h-5 text-blue-400" />
                      <div className="text-blue-400 font-mono text-sm">{milestone.year}</div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{milestone.title}</h3>
                    <p className="text-purple-400 font-semibold mb-2">{milestone.institution}</p>
                    <p className="text-gray-300 mb-1">{milestone.description}</p>
                    <p className="text-gray-400 text-sm">{milestone.details}</p>
                  </motion.div>
                </div>

                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                  <motion.div
                    whileHover={{ scale: 1.5, rotate: 180 }}
                    className="w-6 h-6 bg-blue-500 rounded-full border-4 border-black shadow-lg shadow-blue-500/50"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Skills Section
const Skills = () => {
  const [filter, setFilter] = useState('All');
  
  const skills = {
    Frontend: ['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS'],
    Backend: ['Node.js', 'Express', 'Flask', 'Python'],
    Database: ['SQL', 'MongoDB'],
    Tools: ['Git/GitHub', 'VS Code', 'Jupyter'],
    Other: ['C/C++', 'Linux', 'OpenCV', 'Chart.js'],
  };

  const allCategories = ['All', ...Object.keys(skills)];

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-8 text-white"
        >
          Tech <span className="text-blue-400">Arsenal</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {allCategories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-mono text-sm transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-blue-900/20 text-gray-400 hover:text-blue-400 border border-blue-500/30'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills)
            .filter(([category]) => filter === 'All' || filter === category)
            .map(([category, items], catIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-[#0a0f1f] to-[#0f1a2b] p-6 rounded-lg border border-blue-500/30 shadow-xl shadow-blue-900/20"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="w-5 h-5 text-blue-400" />
                  <h3 className="text-xl font-bold text-blue-400 font-mono">{category}</h3>
                </div>
                <div className="space-y-2">
                  {items.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.1 + index * 0.1 }}
                      whileHover={{ x: 5, scale: 1.02 }}
                      className="relative"
                    >
                      <div className="bg-blue-900/30 rounded-full h-8 flex items-center px-3 overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-500/40 to-purple-500/40 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ delay: catIndex * 0.1 + index * 0.1, duration: 1 }}
                        />
                        <span className="relative z-10 text-gray-200 text-sm font-mono">{skill}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

// 3D Flip Card Project Component
const ProjectCard = ({ project, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="perspective-1000 h-80"
    >
      <motion.div
        className="relative w-full h-full transition-transform duration-700 transform-style-3d cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-[#0a0f1f] to-[#0f1a2b] p-6 rounded-lg border border-blue-500/30 shadow-xl shadow-blue-900/20">
          <Code2 className="w-8 h-8 text-blue-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
          <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-mono border border-blue-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-blue-400 text-sm mt-4 font-mono">Click to flip →</p>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-[#0f1a2b] to-[#0a0f1f] p-6 rounded-lg border border-purple-500/30 shadow-xl shadow-purple-900/20" style={{ transform: 'rotateY(180deg)' }}>
          <h3 className="text-xl font-bold text-purple-400 mb-4">Technologies</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-mono border border-purple-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <motion.a
              href={project.github}
              whileHover={{ scale: 1.1 }}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded-lg text-center text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4" />
              Code
            </motion.a>
            <motion.a
              href={project.live}
              whileHover={{ scale: 1.1 }}
              className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 rounded-lg text-center text-sm font-semibold flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Projects Section
const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [techFilter, setTechFilter] = useState('All');

  const projects = [
    {
      title: 'Travel Planner',
      description: 'AI-powered web app suggesting personalized travel itineraries based on budget and preferences.',
      tech: ['Python', 'React', 'Google API', 'Node.js', 'Express'],
      github: 'https://github.com/smamodia/CerebroX',
      live: '#'
    },
    {
      title: 'Book-Karo',
      description: 'E-commerce platform with secure payments, wishlist, chat support, and KNN-based book recommendations.',
      tech: ['Python', 'React', 'KNN', 'Flask', 'OpenCV'],
      github: 'https://github.com/Prachi-Shende/BooKaro',
      live: '#'
    },
    {
      title: 'MathSolver',
      description: 'Interactive math problem solver with graph visualizations, games, and educational modules.',
      tech: ['Python', 'Grok', 'React', 'Chart.js', 'MathJax'],
      github: 'https://github.com/dikshat25/MathSolver-HackHazards',
      live: '#'
    },
    {
      title: 'Web-Hack Project',
      description: 'Course browsing platform with AI chatbot for doubts and performance-based progress tracking.',
      tech: ['React', 'Node.js', 'AI', 'MongoDB'],
      github: 'https://github.com/smamodia/Wehack-IntelliLearn',
      live: '#'
    }
  ];

  const allTechs = ['All', ...new Set(projects.flatMap(p => p.tech))];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTech = techFilter === 'All' || project.tech.includes(techFilter);
    return matchesSearch && matchesTech;
  });

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-8 text-white"
        >
          Featured <span className="text-blue-400">Projects</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 space-y-4"
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#0a0f1f] border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex justify-center gap-2 flex-wrap">
            {allTechs.map((tech) => (
              <motion.button
                key={tech}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTechFilter(tech)}
                className={`px-4 py-2 rounded-full font-mono text-sm transition-all ${
                  techFilter === tech
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-blue-900/20 text-gray-400 hover:text-blue-400 border border-blue-500/30'
                }`}
              >
                {tech}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Achievements Section
const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: 'CET Percentile 99.45',
      description: 'Achieved remarkable percentile, placing among top candidates in Maharashtra',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Award,
      title: 'Web-Hack',
      description: 'Led team to victory building course platform with AI chatbot',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Users,
      title: 'Leadership Roles',
      description: 'Design Executive at DLA Club, Sector Rep at Rangawardhan',
      color: 'from-pink-500 to-red-500'
    }
  ];

  return (
    <section id="achievements" className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          My <span className="text-blue-400">Achievements</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01}}
                className="bg-gradient-to-br from-[#0a0f1f] to-[#0f1a2b] p-6 rounded-lg border border-blue-500/30 shadow-xl shadow-blue-900/20"
              >
                <motion.div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-4`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                <p className="text-gray-300 text-sm">{achievement.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};



const TerminalSection = () => {
  const [displayedLines, setDisplayedLines] = useState([]);
  const commands = [
    '> Initializing portfolio systems...',
    '> Loading skills: React.js, Python, Node.js',
    '> Compiling projects database...',
    '> All systems operational ✓',
    '> Ready to connect!'
  ];

  useEffect(() => {
    let lineIndex = 0;
    
    const addLine = () => {
      if (lineIndex < commands.length) {
        setDisplayedLines(prev => [...prev, commands[lineIndex]]);
        lineIndex++;
        setTimeout(addLine, 600);
      }
    };

    const timer = setTimeout(addLine, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0a0f1f] border-2 border-blue-500/30 rounded-lg overflow-hidden shadow-2xl shadow-blue-900/30"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-white font-mono text-sm ml-4">mahima@portfolio:~$</span>
          </div>
          <div className="p-6 font-mono text-green-400 text-sm min-h-[200px]">
            {displayedLines.map((line, i) => (
              <div key={i} className="mb-2">
                {line}
              </div>
            ))}
            {displayedLines.length > 0 && (
              <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1"></span>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Get In <span className="text-blue-400">Touch</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">Let's Connect</h3>
            <p className="text-gray-300 mb-6">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            
            <div className="space-y-4">
              <motion.a
                href="mailto:mahisonawnae272005@gmail.com"
                whileHover={{ x: 10, scale: 1.05 }}
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <span>...</span>
              </motion.a>

              <motion.a
                href="https://github.com/Mahi3454"
                whileHover={{ x: 10, scale: 1.05 }}
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Github className="w-6 h-6 text-white" />
                </div>
                <span>...</span>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/mahima-sonawane-829491309/"
                whileHover={{ x: 10, scale: 1.05 }}
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Linkedin className="w-6 h-6 text-white" />
                </div>
                <span>...</span>
              </motion.a>

              {/* <motion.a
                href="https://instagram.com"
                whileHover={{ x: 10, scale: 1.05 }}
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <span>instagram.com/mahima</span>
              </motion.a> */}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-[#0a0f1f] to-[#0f1a2b] p-6 rounded-lg border border-blue-500/30 shadow-xl shadow-blue-900/20"
          >
            <div className="mb-4">
              <label className="block text-gray-300 mb-2 font-mono text-sm">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-[#0a0f1f] border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2 font-mono text-sm">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 bg-[#0a0f1f] border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-300 mb-2 font-mono text-sm">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="4"
                className="w-full px-4 py-2 bg-[#0a0f1f] border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 resize-none"
                required
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.7)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg shadow-blue-500/50"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="relative py-8 border-t border-blue-500/30">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center">
          <p className="text-gray-400 font-mono text-sm mb-4">
            &lt; Designed &amp; Built by <span className="text-blue-400">Mahima Sonawane</span> /&gt;
          </p>
          <p className="text-gray-500 text-xs">
            © 2025 All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <SEOHead />
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <>
          <CustomCursor />
          <ParticleBackground />
          <ScrollToTop />
          <Navbar />
          <Hero />
          <Journey />
          <Skills />
          <Projects />
          <Achievements />          
          <TerminalSection />
          <Contact />
          <Footer />
        </>
      )}
      
      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: #3b82f6 #0a0f1f;
        }
        *::-webkit-scrollbar {
          width: 8px;
        }
        *::-webkit-scrollbar-track {
          background: #0a0f1f;
        }
        *::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}