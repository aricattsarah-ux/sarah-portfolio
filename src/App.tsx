import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, BrainCircuit, Check, Code2,
  Github, Linkedin, Mail, MapPin, Menu, Moon, Sun, X, Download,
  ShieldCheck, Bot, GraduationCap, Crosshair, Radar, Cpu, Activity,
} from 'lucide-react'
import { education, experience, profile, projects, skillGroups } from './data/portfolio'

const navItems = [
  ['About', 'about'], ['Experience', 'experience'], ['Projects', 'projects'],
  ['Technical Skills', 'skills'], ['Education', 'education'], ['Contact', 'contact'],
]

function SectionHeading({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return <div className="section-heading"><span className="eyebrow"><span>{number}</span> / {eyebrow}</span><h2>{title}</h2></div>
}

function ProjectIllustration({ type }: { type: string }) {
  return <div className={`project-illustration ${type}`} aria-hidden="true">
    {type === 'rescue' ? <><div className="radar-ring ring-one"/><div className="radar-ring ring-two"/><div className="radar-cross"><Crosshair size={24}/></div><span className="sensor sensor-gps">GPS</span><span className="sensor sensor-imu">IMU</span><span className="sensor sensor-lidar"><Radar size={15}/> LiDAR</span><span className="sensor sensor-cam">CAM</span><span className="illustration-index">FIELD SYSTEM / 01</span></> :
      <><div className="arm-base"/><div className="arm-joint joint-one"/><div className="arm-segment segment-one"/><div className="arm-joint joint-two"/><div className="arm-segment segment-two"/><div className="arm-grip"/><div className="gesture-wave"><Activity size={26}/></div><span className="illustration-index">GESTURE INPUT / 02</span></>}
  </div>
}

const heroRoles = ['Robotics & Artificial Intelligence', 'Software Testing', 'Machine Learning']
const heroFocus = [
  { label: 'Robotics', icon: Bot, detail: 'Robotics systems · ROS · sensor integration' },
  { label: 'Python', icon: Code2, detail: 'Python · data workflows · model validation' },
  { label: 'AI / ML', icon: BrainCircuit, detail: 'Machine learning · food recognition' },
  { label: 'Testing', icon: ShieldCheck, detail: 'Software quality · security validation' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const [activeFocus, setActiveFocus] = useState(0)
  const [roleIndex, setRoleIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setRoleIndex(index => (index + 1) % heroRoles.length), 3200)
    return () => window.clearInterval(timer)
  }, [reduceMotion])
  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' as const } },
  }
  const closeMenu = () => setMenuOpen(false)

  return <div className={dark ? 'app dark' : 'app'}>
    <header className="site-header">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">S.</span><span>Sarah Roy Aricatt</span></a>
      <nav id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <a className="button button-small button-outline header-resume" href="/resume.pdf" download="Sarah-Roy-Aricatt-Resume.pdf"><Download size={15}/> Resume</a>
        <button className="icon-button menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="availability"><span className="status-dot"/> ROBOTICS · AI · SOFTWARE QUALITY</motion.div>
          <motion.p initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .08 }} className="hero-kicker">HELLO, I'M</motion.p>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }} className="hero-title">Sarah Roy<br/><span>Aricatt.</span></motion.h1>
          <div className="hero-role" aria-live="polite" aria-atomic="true"><span className="role-rule"/><AnimatePresence mode="wait" initial={false}><motion.span key={heroRoles[roleIndex]} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .25 }}>{heroRoles[roleIndex]}</motion.span></AnimatePresence></div>
          <motion.p initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }} className="hero-description">B.Tech graduate with experience in software testing, cybersecurity product validation and machine learning. Interested in robotics and building reliable intelligent systems.</motion.p>
          <div className="hero-actions"><a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></a><a href="#contact" className="text-link">Let's connect <ArrowDownRight size={17}/></a><a href="/resume.pdf" download="Sarah-Roy-Aricatt-Resume.pdf" className="hero-resume-link"><Download size={15}/> Resume</a></div>
          <div className="hero-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a><span className="social-location"><MapPin size={14}/> {profile.location}</span></div>
        </div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .65 }}>
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="hero-console">
            <div className="console-top"><span><i/> SYSTEMS / FIELD NOTES</span><span>SR—01</span></div>
            <svg className="hero-robot" viewBox="0 0 360 270" role="img" aria-label="Technical line illustration of a robotic arm with connected sensor nodes">
              <defs><linearGradient id="armGlow" x1="0" x2="1"><stop stopColor="#E9D8CA"/><stop offset="1" stopColor="#c99e8f"/></linearGradient></defs>
              <path className="circuit-line" d="M25 42h52l18 18h32M294 42h-30l-20 20h-18M22 218h48l20-20h30M315 215h-47l-18-20h-22"/>
              <circle className="node" cx="25" cy="42" r="4"/><circle className="node" cx="294" cy="42" r="4"/><circle className="node" cx="22" cy="218" r="4"/><circle className="node" cx="315" cy="215" r="4"/>
              <path className="robot-base" d="M113 201h114l-15 20h-84z"/><path className="robot-arm" d="M148 200l8-66 43-36 34 10-11 15-25-5-23 25-3 57z"/>
              <circle className="robot-joint" cx="156" cy="134" r="12"/><circle className="robot-joint" cx="199" cy="98" r="11"/>
              <path className="robot-tool" d="M222 109l23 8m-23-8l3 24m-3-24l-16-18"/><path className="sensor-beam" d="M199 68v-20m-9 20l-10-17m28 17l10-17"/>
              <circle className="scan-ring" cx="199" cy="98" r="34"/><text x="25" y="34">SENSOR ARRAY</text><text x="242" y="238">ROBOTICS / AI</text>
            </svg>
            <div className="console-bottom"><span className="console-state"><i/> EXPLORING SYSTEMS</span><AnimatePresence mode="wait" initial={false}><motion.span key={activeFocus} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>{heroFocus[activeFocus].detail}</motion.span></AnimatePresence></div>
          </div>
          <div className="focus-orbit" aria-label="Explore areas of focus">{heroFocus.map(({ label, icon: Icon }, index) => <button key={label} className={activeFocus === index ? `focus-chip focus-${index} selected` : `focus-chip focus-${index}`} onClick={() => setActiveFocus(index)} aria-pressed={activeFocus === index}><Icon size={15}/><span>{label}</span></button>)}</div>
          <span className="art-caption">Curiosity meets precision.</span>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>
      <section className="intro-strip"><div className="section-wrap intro-inner"><span>FOCUSED ON</span><p>Reliable software <i>·</i> Intelligent systems <i>·</i> Continuous learning</p></div></section>

      <section className="section-wrap content-section" id="about">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Precise by practice."/>
        <div className="about-grid"><div className="about-lead"><p>I enjoy exploring how technology works — and making sure it works the way it should.</p></div><div className="about-body"><p>{profile.summary}</p><p>My background spans software testing, cybersecurity product validation and machine learning. I’m drawn to intelligent systems and robotics, and bring a practical testing mindset to each challenge.</p><a href="#experience" className="inline-link">Explore my experience <ArrowUpRight size={15}/></a></div></div>
      </section>

      <section className="experience-section" id="experience"><div className="section-wrap content-section">
        <SectionHeading number="02" eyebrow="WHERE I'VE LEARNED" title="Experience & internships."/>
        <div className="timeline">{experience.map((item, i) => <motion.article className="timeline-item" key={item.company} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
          <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div><div className="timeline-content">
            <div className="timeline-top"><h3>{item.company}</h3><span className="period">{item.period}</span><p className="role">{item.role}</p></div>
            <p className="location"><MapPin size={13}/> {item.location}</p>
            <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
            {item.metric && <div className="experience-metric"><strong>{item.metric.value}</strong><span>{item.metric.label}</span>{item.metric.detail && <small>{item.metric.detail}</small>}</div>}
          </div></motion.article>)}</div>
      </div></section>

      <section className="projects-section" id="projects"><div className="section-wrap content-section">
        <SectionHeading number="03" eyebrow="SELECTED WORK" title="Projects with purpose."/>
        <div className="project-list">{projects.map((project, i) => <motion.article className={activeProject === i ? 'project-card expanded' : 'project-card'} key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }}>
          <div className="project-showcase"><ProjectIllustration type={project.visual}/><div className="project-copy"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><button className="project-toggle" onClick={() => setActiveProject(activeProject === i ? null : i)} aria-expanded={activeProject === i}>{activeProject === i ? 'Close project details' : 'View project details'} {activeProject === i ? <X size={16}/> : <ArrowUpRight size={16}/>}</button></div></div>
          {activeProject === i && <div className="project-details"><div><span className="detail-label">OBJECTIVE</span><p>{project.objective}</p></div><div><span className="detail-label">CONTRIBUTION</span><p>{project.contribution}</p></div><div><span className="detail-label">TECHNOLOGIES</span><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></div>}
        </motion.article>)}</div>
        <p className="project-note"><Bot size={16}/> Academic work focused on practical development and system validation.</p>
      </div></section>

      <section className="section-wrap content-section" id="skills"><SectionHeading number="04" eyebrow="WHAT I WORK WITH" title="Technical skills."/>
        <div className="skills-grid">{skillGroups.map((group, i) => <motion.div className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}><div className="skill-card-head"><span>0{i + 1}</span>{i === 0 ? <Check/> : i === 1 ? <ShieldCheck/> : i === 2 ? <Code2/> : i === 3 ? <Cpu/> : <Bot/>}</div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></motion.div>)}</div>
      </section>

      <section className="education-section" id="education"><div className="section-wrap content-section education-inner"><SectionHeading number="05" eyebrow="LEARNING FOUNDATION" title="Education."/><div className="education-card"><div className="education-icon"><GraduationCap size={28}/></div><div><span className="education-period">{education.period}</span><h3>{education.institution}</h3><p>{education.qualification}</p><span className="location"><MapPin size={13}/> {education.location}</span></div><ArrowUpRight className="education-arrow"/></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><span className="eyebrow"><span>06</span> / GET IN TOUCH</span><h2>Have a challenge<br/>in mind? <em>Let's talk.</em></h2><p>I'm interested in connecting with people working on thoughtful products, intelligent systems and meaningful technology.</p><a className="button button-light" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17}/></a><div className="contact-bottom"><a href={`mailto:${profile.email}`}><Mail size={16}/> {profile.email}</a><span>BASED IN {profile.location.toUpperCase()}</span></div></div></section>
    </main>
    <footer className="footer"><div className="section-wrap footer-inner"><a href="#home" className="brand"><span className="brand-mark">S.</span><span>Sarah Roy Aricatt</span></a><span>Designed with curiosity. Built with care.</span><div><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a></div><span className="copyright">© {new Date().getFullYear()}</span></div></footer>
  </div>
}

export default App
