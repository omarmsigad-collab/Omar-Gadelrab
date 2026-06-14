import { Suspense, useState } from 'react'
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const [activeAbout, setActiveAbout] = useState<string | null>(null);

  const aboutContent = {
    wrestling: {
      title: "Wrestling",
      image: "/wrestle.JPG",
      text: "I’ve been wrestling for 5 years, originally drawn to the sport through an interest in martial arts. Wrestling has shaped me into a disciplined, focused, and resilient athlete, teaching me how to handle failure, build strong work ethic, and develop leadership on and off the mat.\n\nMy style is technical with a scrappy edge, built on mental toughness and staying composed under pressure. I’m a Santa Clara County champion, and I take pride in the consistency it took to reach that level. My goal is to qualify for state as I continue improving every day with a disciplined and focused mindset."
    },
    football: {
      title: "Football",
      image: "/football.jpg",
      text: "I am in my second year of playing football, originally introduced to the sport through a family tradition. Over time, football has helped me develop discipline, composure, and a strong sense of responsibility both on and off the field.\n\nI play quarterback as a pocket passer, with my strongest attribute being my ability to stay composed under pressure. I focus on making smart, controlled decisions and leading the offense with confidence and stability.\n\nMy goal is to continue developing as a leader for my team, earning trust through consistency, preparation, and a disciplined mindset."
    },
    coding: {
      title: "Coding and Math",
      image: "/math.png",
      text: "I have been coding for 3 years, focused on problem solving through machine learning, AI, and app development. I enjoy building projects end-to-end, including a cancer classification model for malignant and benign detection.\n\nIn math, I am strong with a focus on trigonometry and visual problem solving. I have also tutored friends, which has strengthened my understanding and communication of concepts.\n\nI enjoy combining math and coding to solve real problems and aim to continue advancing into higher levels of math while building larger, real-world AI projects."
    }
  }

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="h-screen w-full overflow-y-auto snap-y snap-mandatory scroll-smooth bg-black">
      {/* Background Shader */}
      <div className="fixed inset-0 z-0 bg-black">
        <ShaderGradientCanvas
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            pointerEvents: 'none'
          }}
          pixelDensity={1}
          fov={45}
        >
          <Suspense fallback={null}>
            <ShaderGradient
              control="props"
              animate="on"
              brightness={1}
              cAzimuthAngle={180}
              cDistance={2.8}
              cPolarAngle={80}
              cameraZoom={9.1}
              color1="#606080"
              color2="#387fd7"
              color3="#212121"
              envPreset="city"
              grain="on"
              lightType="3d"
              positionX={0}
              positionY={0}
              positionZ={0}
              range="disabled"
              rangeEnd={40}
              rangeStart={0}
              reflection={0.1}
              rotationX={50}
              rotationY={0}
              rotationZ={-60}
              shader="defaults"
              type="waterPlane"
              uAmplitude={0}
              uDensity={1.5}
              uFrequency={0}
              uSpeed={0.3}
              uStrength={1.5}
              uTime={8}
              wireframe={false}
            />
          </Suspense>
        </ShaderGradientCanvas>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-black/20">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-white tracking-tighter"
        >
          OG
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-8 text-sm font-medium text-white/70"
        >
          <button onClick={() => scrollTo('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors cursor-pointer">About</button>
          <button onClick={() => scrollTo('projects')} className="hover:text-white transition-colors cursor-pointer text-white">Projects</button>
          <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors cursor-pointer">Contact</button>
        </motion.div>
      </nav>

      {/* Slide 1: Hero */}
      <section id="home" className="relative h-screen w-full snap-start flex items-center justify-center p-8 overflow-hidden">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 space-y-8"
          >
            {/* Localized Gradient Blur */}
            <div className="absolute -inset-10 bg-[#387fd7]/20 blur-[120px] rounded-full -z-10 animate-pulse"></div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white">
              Omar <br /> Gadelrab
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light max-w-xl">
              Hi, I'm Omar, a sophomore at Lynbrook High who's passionate about problem-solving. 
              Whether it's problems in code, technology, math problems or just legos, 
              I see everything as a problem and solution.
            </p>
            <div className="pt-4 flex gap-4">
              <button 
                onClick={() => scrollTo('projects')}
                className="inline-block group relative px-10 py-4 bg-white/10 text-white font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 border-2 border-[#387fd7]"
              >
                <span className="relative z-10">Projects</span>
                <div className="absolute inset-0 bg-[#387fd7]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
              <button 
                onClick={() => scrollTo('contact')}
                className="inline-block group relative px-10 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Get in touch</span>
                <div className="absolute inset-0 bg-[#387fd7] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full flex items-end justify-center lg:justify-end"
          >
            <div className="relative w-full h-[80vh] lg:h-full group">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none"></div>
              <img 
                src="/pro.heic" 
                alt="Omar Gadelrab" 
                className="w-full h-full object-cover object-top filter contrast-[1.1] grayscale-0 hover:grayscale transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop';
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Slide 2: About Me */}
      <section id="about" className="relative h-screen w-full snap-start flex flex-col items-center justify-center p-8 bg-white/5 backdrop-blur-3xl border-t border-white/10">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-12 self-start"
        >
          About me
        </motion.h2>

        <div className="relative w-full max-w-7xl h-[60vh]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full">
            {/* Wrestling */}
            <motion.div 
              onClick={() => setActiveAbout('wrestling')}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 cursor-pointer"
            >
              <img src="/wrestle.JPG" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">Wrestling</h3>
                <p className="text-white/50 text-sm opacity-0 group-hover:opacity-100 transition-opacity">Click to learn more</p>
              </div>
            </motion.div>

            {/* Football */}
            <motion.div 
              onClick={() => setActiveAbout('football')}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 cursor-pointer"
            >
              <img src="/football.jpg" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">Football</h3>
                <p className="text-white/50 text-sm opacity-0 group-hover:opacity-100 transition-opacity">Click to learn more</p>
              </div>
            </motion.div>

            {/* Coding and Math */}
            <motion.div 
              onClick={() => setActiveAbout('coding')}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 cursor-pointer"
            >
              <img src="/math.png" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white tracking-tight text-balance leading-tight">Coding and Math</h3>
                <p className="text-white/50 text-sm opacity-0 group-hover:opacity-100 transition-opacity">Click to learn more</p>
              </div>
            </motion.div>
          </div>

          <AnimatePresence>
            {activeAbout && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 z-20 flex items-center justify-center"
              >
                <div className="relative w-full h-full bg-black/90 backdrop-blur-3xl rounded-3xl border border-white/20 p-8 md:p-12 overflow-y-auto">
                  <button 
                    onClick={() => setActiveAbout(null)}
                    className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                  </button>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10">
                      <img 
                        src={aboutContent[activeAbout as keyof typeof aboutContent].image} 
                        className="w-full h-full object-cover"
                        alt={aboutContent[activeAbout as keyof typeof aboutContent].title}
                      />
                    </div>
                    <div className="space-y-6">
                      <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
                        {aboutContent[activeAbout as keyof typeof aboutContent].title}
                      </h3>
                      <div className="space-y-4">
                        {aboutContent[activeAbout as keyof typeof aboutContent].text.split('\n\n').map((paragraph, i) => (
                          <p key={i} className="text-xl text-white/80 leading-relaxed font-light">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Slide 3: Projects */}
      <section id="projects" className="relative h-screen w-full snap-start flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-3xl border-t border-white/10">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-12 self-start"
        >
          Projects
        </motion.h2>

        <div className="w-full max-w-6xl space-y-8">
          {/* One Click Project */}
          <motion.a 
            href="https://github.com/omarmsigad-collab/One-Click-Insight"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.01 }}
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-12 transition-all duration-300 hover:bg-white/10"
          >
            {/* Image Container */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-video rounded-2xl overflow-hidden bg-black/20">
              <img 
                src="/lmnop.jpg" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="One Click Project"
              />
            </div>

            {/* Content Container */}
            <div className="flex-1 space-y-4">
              <div className="inline-block px-4 py-1 rounded-full bg-[#387fd7]/20 border border-[#387fd7]/30 text-[#387fd7] text-sm font-bold tracking-wider uppercase mb-2">
                New Project
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">One Click</h3>
              <p className="text-xl text-white/70 leading-relaxed font-light">
                A sleek macOS application that uses Gemini AI to instantly analyze and summarize anything on your screen or browser with a single click.
              </p>
              <div className="flex items-center gap-2 text-[#387fd7] font-bold group-hover:gap-4 transition-all pt-4">
                View on GitHub 
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </div>
            </div>
          </motion.a>

          {/* DermaNet Project */}
          <motion.a 
            href="https://github.com/omarmsigad-collab/DermaNet"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.01 }}
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-12 transition-all duration-300 hover:bg-white/10"
          >
            {/* Image Container */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-video rounded-2xl overflow-hidden bg-black/20">
              <img 
                src="/cancer.png" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="DermaNet Project"
              />
            </div>

            {/* Content Container */}
            <div className="flex-1 space-y-4">
              <div className="inline-block px-4 py-1 rounded-full bg-[#387fd7]/20 border border-[#387fd7]/30 text-[#387fd7] text-sm font-bold tracking-wider uppercase mb-2">
                Featured Project
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">DermaNet</h3>
              <p className="text-xl text-white/70 leading-relaxed font-light">
                An advanced skin cancer detection system leveraging deep learning to assist in early diagnosis. 
                Built with precision and a focus on healthcare accessibility.
              </p>
              <div className="flex items-center gap-2 text-[#387fd7] font-bold group-hover:gap-4 transition-all pt-4">
                View on GitHub 
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </div>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Slide 4: Contact */}
      <section id="contact" className="relative h-screen w-full snap-start flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-3xl border-t border-white/10">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-12 self-start"
        >
          Get in touch
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl h-[50vh]">
          {/* Email Section */}
          <motion.a 
            href="mailto:Omar.msi.gad@gmail.com"
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 flex flex-col items-center justify-center p-12 text-center"
          >
            <div className="absolute inset-0 z-0">
              <img src="/mail.png" className="w-full h-full object-contain opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-75" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-2">Email</h3>
              <p className="text-white/60 text-lg">Omar.msi.gad@gmail.com</p>
            </div>
          </motion.a>

          {/* GitHub Section */}
          <motion.a 
            href="https://github.com/omarmsigad-collab"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 flex flex-col items-center justify-center p-12 text-center"
          >
            <div className="absolute inset-0 z-0">
              <img src="/github.png" className="w-full h-full object-contain opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-75" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-2">GitHub</h3>
              <p className="text-white/60 text-lg">omarmsigad-collab</p>
            </div>
          </motion.a>
        </div>
      </section>
    </div>
  )
}

export default App
