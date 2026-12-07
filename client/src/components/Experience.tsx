import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const initialExperiences = [
  {
    id: 1,
    year: "Apr/2024 - Dec/2026",
    title: "Senior AI/Full-Stack Engineer",
    company: "Jurin AI (remote)",
    description: "I architected and developed a production-grade GraphRAG platform serving 1,000+ users, combining Python, FastAPI, Neo4j, vector databases, LangChain, and multi-agent LLM workflows to deliver scalable AI-powered reasoning and automation. I also focused on LLM evaluation, model output quality, red-team testing, prompt injection defense, and human-in-the-loop feedback, while leading AWS infrastructure improvements that reduced deployment time from 2 hours to under 10 minutes.",
  },
  {
    id: 2,
    year: "Oct/2021 - Dev/2023",
    title: "Machine Learning Engineer",
    company: "MEMORY LAB Inc. (remote)",
    description: "Developed and optimized enterprise-scale semantic search and NLP systems processing 5M+ documents, leveraging Apache Spark, ETL pipelines, and retrieval-based QA to deliver high-precision information retrieval across large datasets. Focused on model evaluation, training data curation, annotation quality, and retrieval optimization, improving model accuracy and system performance by 20–35% while maintaining 99.9% uptime across AWS production infrastructure.",
  },
  {
    id: 3,
    year: " Mar/2018 - Aug/2021",
    title: "Software/Full-Stack Engineer",
    company: "NEXTA Inc. (hybrid)",
    description: "Developed and maintained enterprise-grade web applications serving 50,000+ users across finance and insurance, building scalable frontend and backend systems with Vue.js, JavaScript, Django, Node.js, and REST APIs. Engineered chatbot automation handling 100,000+ annual interactions and optimized conversational accuracy through response evaluation, intent refinement, and workflow improvements, while delivering data-driven ETL pipelines and client-focused software solutions.",
  },  
  {
    id: 4,
    year: " May/2017 - Mar/2018",
    title: "Software Developer",
    company: "NEXTA Inc. (onsite)",
    description: "Developed full-stack web and mobile applications using Node.js, AngularJS, and Ionic, building scalable REST APIs and implementing automated unit and integration testing. Contributed to agile product development, CI/CD automation using GitLab and CircleCI, and cross-functional engineering initiatives to improve software quality, deployment reliability, and release efficiency.",
  },
  {
    id: 5,
    year: " 2015 - 2016",
    title: "Frontend Devleoper",
    company: "Ripcord (intership)",
    description: "Developed high-performance medical imaging and enterprise web applications, building diagnostic image visualization tools, offline-capable web solutions, reusable UI frameworks, and localization management systems using Microsoft Silverlight and modern web technologies. Optimized database performance and indexing for emergency medical systems, reducing response times from 30 seconds to under 0.5 seconds and significantly improving system responsiveness.",
  },
  {
    id: 6,
    year: "2012 - 2016",
    title: "Bachelor of Science in Computer Science",
    company: "Califonia State University, East Bay",
    description: "Studied Computer Science with strong foundations in programming, algorithms, data structures, databases, operating systems, and computer networks. Built practical problem-solving skills, software development knowledge, and IT system understanding.",
  },
  // {
  //   id: 3,
  //   year: "2019 - 2021",
  //   title: "Junior Developer",
  //   company: "StartUp Inc",
  //   description: "Developed and maintained internal tools and client-facing dashboards.",
  // },
];

export default function Experience() {
  const [items, setItems] = useState(initialExperiences);
  const [newItem, setNewItem] = useState({ year: "", title: "", company: "", description: "" });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const addItem = () => {
    if (newItem.year && newItem.title && newItem.company) {
      setItems([{ ...newItem, id: Date.now() }, ...items]);
      setNewItem({ year: "", title: "", company: "", description: "" });
      setIsDialogOpen(false);
    }
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <section id="experience" className="py-20 px-4 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-16">
        <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white">
          <span className="text-primary">02.</span> EXPERIENCE
        </h2>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>

          </DialogTrigger>
          <DialogContent className="bg-black/95 border-primary/20 text-white">
            <DialogHeader>
              <DialogTitle className="font-orbitron text-primary">NEW EXPERIENCE</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <Input placeholder="Year (e.g. 2024 - Present)" value={newItem.year} onChange={e => setNewItem({...newItem, year: e.target.value})} className="bg-white/5 border-white/10" />
              <Input placeholder="Job Title" value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})} className="bg-white/5 border-white/10" />
              <Input placeholder="Company" value={newItem.company} onChange={e => setNewItem({...newItem, company: e.target.value})} className="bg-white/5 border-white/10" />
              <Textarea placeholder="Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className="bg-white/5 border-white/10" />
              <Button onClick={addItem} className="w-full bg-primary text-black font-orbitron font-bold">SAVE ENTRY</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative border-l-2 border-white/10 ml-4 md:ml-1/2 space-y-12">
        {items.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative pl-8 md:pl-0"
          >
            <div className="absolute top-0 left-[-9px] w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_#39ff14] z-10" />
            
            <div className={`md:flex items-start justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-[45%] mb-2 md:mb-0"></div>
              
              <div className="md:w-[45%] glass-card p-6 rounded-xl border-l-4 border-l-primary group relative">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-orbitron rounded-full mb-2 border border-primary/20">
                  {exp.year}
                </span>
                <h3 className="text-xl font-bold font-rajdhani text-white mb-1">{exp.title}</h3>
                <h4 className="text-md text-gray-400 font-space mb-4">{exp.company}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
