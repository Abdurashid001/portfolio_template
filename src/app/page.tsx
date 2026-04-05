"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Terminal, Code, Server, AppWindow, ExternalLink, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Chip from '@mui/material/Chip';

// Define custom MUI theme for dark mode
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#6366f1', // Indigo
    },
    background: {
      default: '#0a0a0a',
      paper: '#171717',
    }
  },
});

type Project = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  techStack: string;
  demoLink: string;
  githubLink: string;
};

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  
  // Contact state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/messages", {
        method: "POST",
        body: JSON.stringify({ name, email, message }),
      });
      setStatus("success");
      setName(""); setEmail(""); setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <div className="min-h-screen bg-[#050505] text-neutral-100 selection:bg-indigo-500/30 overflow-x-hidden font-sans">
        
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-neutral-800">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-cyan-400">
              DevPortfolio.
            </span>
            <div className="hidden md:flex gap-6">
              <a href="#about" className="text-sm font-medium hover:text-indigo-400 transition">About</a>
              <a href="#projects" className="text-sm font-medium hover:text-indigo-400 transition">Work</a>
              <a href="#contact" className="text-sm font-medium hover:text-indigo-400 transition">Contact</a>
            </div>
            <a href="/admin" className="text-xs text-neutral-500 hover:text-neutral-300 transition">Admin Login</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
                Engineer. Architect. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-teal-400">
                  Problem Solver.
                </span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto"
            >
              Mastering the backend with <span className="text-red-400">Laravel</span>, <span className="text-green-500">Django</span>, and <span className="text-blue-400">Yii</span>. 
              Commanding infrastructure as a <span className="text-indigo-400">SysAdmin</span>. Building seamless web experiences.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex justify-center gap-4"
            >
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-indigo-500/20" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                View My Work
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg border-neutral-700 hover:bg-neutral-800 text-neutral-300" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Contact Me
              </Button>
            </motion.div>
          </div>
        </section>

        {/* About / Skills */}
        <section id="about" className="py-24 px-6 bg-neutral-950 border-y border-neutral-900 relative">
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-3"
            >
              <Server className="text-indigo-500" /> Core Competencies
            </motion.h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Backend Architecture", desc: "Building robust APIs with Laravel, Django, and Yii frameworks.", icon: Code },
                { title: "SysAdmin & DevOps", desc: "Linux administration, deployment pipelines, Docker, and Nginx/Apache.", icon: Terminal },
                { title: "Frontend Engineering", desc: "Crafting modern, responsive UIs with React, Next.js, and pure CSS.", icon: AppWindow },
              ].map((skill, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-indigo-500/50 transition-colors group"
                >
                  <skill.icon className="w-10 h-10 text-indigo-400 mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold mb-3">{skill.title}</h3>
                  <p className="text-neutral-400">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-3"
          >
            <Code className="text-cyan-400" /> Featured Work
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.length === 0 ? (
              <p className="text-neutral-500 col-span-full text-center py-12">No projects added yet. Use the Admin panel to add some magic.</p>
            ) : (
              projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 transition-all shadow-lg hover:shadow-cyan-500/10 flex flex-col h-full"
                >
                  <div className="h-48 bg-neutral-800 relative overflow-hidden">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-600 bg-neutral-950">No Image provided</div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-neutral-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                      {project.techStack.split(",").map((tech, idx) => (
                        <Chip key={idx} label={tech.trim()} size="small" variant="outlined" color="primary" sx={{ color: '#a5b4fc', borderColor: '#4338ca' }} />
                      ))}
                    </div>
                    <div className="flex gap-4 border-t border-neutral-800 pt-4">
                      {project.demoLink && (
                        <a href={project.demoLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300">
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                      )}
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm text-neutral-400 hover:text-white">
                          <FaGithub className="w-4 h-4" /> Source
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-neutral-950 border-t border-neutral-900">
          <div className="max-w-3xl mx-auto">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-neutral-900 border border-neutral-800 p-8 md:p-12 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />
              
              <h2 className="text-3xl font-bold mb-2">Let's Build Something Great.</h2>
              <p className="text-neutral-400 mb-8">Reach out if you need a scalable backend architecture, server management, or just want to connect.</p>
              
              <form onSubmit={handleContactSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-neutral-300">Your Name</Label>
                    <Input value={name} onChange={e => setName(e.target.value)} required placeholder="John Doe" className="bg-neutral-950 border-neutral-800 focus-visible:ring-indigo-500" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-neutral-300">Email Address</Label>
                    <Input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="john@example.com" className="bg-neutral-950 border-neutral-800 focus-visible:ring-indigo-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-neutral-300">Message</Label>
                  <Textarea value={message} onChange={e => setMessage(e.target.value)} required placeholder="How can I help you?" className="min-h-[120px] bg-neutral-950 border-neutral-800 focus-visible:ring-indigo-500" />
                </div>
                <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 py-6 text-md font-medium">
                  {status === "loading" ? "Sending..." : <span className="flex items-center gap-2">Send Message <Send className="w-4 h-4" /></span>}
                </Button>
                {status === "success" && <p className="text-green-400 mt-2 text-sm">Message sent successfully!</p>}
                {status === "error" && <p className="text-red-400 mt-2 text-sm">Something went wrong. Please try again.</p>}
              </form>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-neutral-500 text-sm border-t border-neutral-900 bg-[#050505]">
          <p>© {new Date().getFullYear()} DevPortfolio. Built with Next.js, ShadCN, Material UI & Tailwind CSS.</p>
        </footer>

      </div>
    </ThemeProvider>
  );
}
