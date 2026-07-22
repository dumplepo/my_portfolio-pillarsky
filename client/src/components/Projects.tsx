import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const initialProjects = [
  {
    id: 1,
    title: "LLM-Toolchain",
    category: "RAG, Fine-Tuning Chains",
    image: "/images/LLM-toolchain.png",
    tech: ["LangChain", "FastAPI", "Artificial Intelligence", "Machine Learning", "Python"],
    description: "A modular toolchain for large language model workflows, designed to support document ingestion, retrieval-augmented generation (RAG), and structured evaluation of model outputs. It enables flexible chaining of LLM components for building, testing, and optimizing AI pipelines in production or research environments.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/LLM_Toolchain.git",
  },
  {
    id: 2,
    title: "Enhanced Feedback Analysis System",
    category: "AI Agent",
    image: "/images/agentic.png",
    tech: ["Python", "Flask (REST + SSE)", "Mistral + Phidata (Agentic)", "LangChain (RAG)", "FAISS", "all-MiniLM-L6-v2", "Pandas", "Bootstrap", "Jinja2"],
    description: "A multi-agent AI platform that transforms raw customer feedback into structured insights using advanced NLP techniques. It goes beyond sentiment analysis by extracting entities, relationships, and comparative opinions through agentic LLM workflows, enabling deeper understanding of customer behavior and feedback patterns for analytics and decision-making.",
    livedemo: "https://bits-dissertation-project-sra-2fdf8c78ca1c.herokuapp.com/",
    githublink: "https://github.com/dumplepo/Enhanced_Feedback_Analysis_System",
  },
  {
    id: 3,
    title: "Intelligent Video Object Detection",
    category: "Computer Vision",
    image: "/images/object_detection.png",
    tech: ["Computer Vision","Python","Qt Framework","YOLO","Object Detection"],
    description: "A high-performance computer vision system designed for real-time object detection and segmentation in video streams. Built with YOLO-based models and a PyQt interface, it supports GPU-accelerated processing, interactive visualization, and automated reporting, enabling efficient analysis of visual data in dynamic environments.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/Intelligent_Video_Object_Detection.git",
  },
  {
    id: 4,
    title: "AI Tennis Match Analyzer",
    category: "Compter Vision",
    image: "/images/ai_tennis.png",
    tech: ["Computer Vision","YOLO","Object Detection & Tracking","Python"],
    description: "An end-to-end AI system for analyzing tennis matches using computer vision. It detects players and tracks ball movement using YOLO models, applies court keypoint detection for perspective correction, and generates broadcast-ready video outputs with performance metrics such as shot speed, rally statistics, and player movement analytics.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/AI_Tennis_Match_Analyzer.git",
  },
  {
    id: 5,
    title: "Realtime badminton AI in Action",
    category: "Computer Vision",
    image: "/images/badminton.jpg",
    tech: ["Image Processing","Deep Learning","Computer Vision","Python","OpenCV"],
    description: "A real-time badminton tracking system built using computer vision and deep learning techniques. It processes live or recorded single-camera footage to detect and track gameplay dynamics, generating accurate match analytics and performance insights for players and coaching analysis.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/Realtime_badminton_AI_in_Action.git",
  },
  {
    id: 6,
    title: "Resume Screening AI",
    category: "ML",
    image: "/images/resume.png",
    tech: ["Groq API", "LLaMA3", "Streamlit", "Python", "FastAPI", "PyMuPDF", "OCR", "JSON Schema"],
    description: "An AI-powered recruitment tool that automates resume screening using OCR and LLaMA 3. It extracts and interprets candidate information from resumes, then classifies applicants into categories such as finalist, on-hold, or rejected, helping streamline and accelerate the hiring process.",
    livedemo: "https://resume-screening-ai-ct5hlbyrzyu78bf7gvrguc.streamlit.app",
    githublink: "https://github.com/dumplepo/Resume_screening_ai.git",
  },
  {
    id: 7,
    title: "Optical Character Recognition (OCR)",
    category: "Computer Vision",
    image: "/images/ocr.jpg",
    tech: ["Computer Vision","OCR Algorithm","Python","Machine Learning","Deep Learning"],
    description: "A text extraction system that leverages OCR technology (PyTesseract) to convert images and PDF documents into machine-readable text. Built with Python and computer vision techniques, it enables automated document digitization and efficient data extraction for downstream processing and analysis.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/OCR-based_text_extraction_system.git",
  },
  {
    id: 8,
    title: "Image to text OCR project | Computer Vision | PyTesseract",
    category: "Computer Vision",
    image: "/images/iamge2text.jpg",
    tech: ["Tesseract OCR","Machine Learning","Computer Vision","Deep Learning","Python"],
    description: "An OCR-based image-to-text extraction application built with Python. It uses OpenCV and PyTesseract for preprocessing and text recognition, with a Tkinter GUI that allows users to upload images, apply enhancements like grayscale conversion and denoising, and extract text with improved accuracy for easy viewing and reuse.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/Image_to_text_OCR_project.git",
  },
  {
    id: 9,
    title: "AI-powered chatbot act as an intelligent agent for customer support",
    category: "AI, ML",
    image: "/images/AI-chatbot.jpg",
    tech: ["AI Chatbot","AI Agent Development","Artificial Intelligence","Machine Learning"],
    description: "An intelligent AI chatbot designed for customer support and sales automation. It leverages machine learning and agent-based architecture to handle complex user queries, deliver personalized responses, and adapt to company-specific knowledge, improving customer engagement and streamlining support workflows.",
    livedemo: "https://upchat.io/",
    githublink: "https://github.com/dumplepo/ai_customer_support.git",
  },
  {
    id: 10,
    title: "Agricultural Intelligence Platform",
    category: "AI, Computer Vision",
    image: "/images/agricultural.png",
    tech: ["Computer Vision","PyTorch","Python","Geospatial Data","Satellite Image"],
    description: "An AI-powered agricultural analytics system that integrates data from drones, mobile devices, and satellite imagery to enable real-time crop monitoring. Built with computer vision and geospatial processing techniques, it detects crop health issues and provides actionable insights to improve agricultural productivity and decision-making.",
    livedemo: "https://smartaisolutions.net/",
    githublink: "https://github.com/dumplepo/agricultural_intelligence.git",
  },
  {
    id: 12,
    title: "NLP Sentiment Analysis",
    category: "NLP ML",
    image: "/images/nlp.png",
    tech: ["Python", "FLASK", "TRANSFORMERS", "PYTORCH"],
    description: "An interactive web application for sentiment and emotion analysis using pretrained transformer models. It processes text through a full NLP pipeline including cleaning, tokenization, lemmatization, POS tagging, and NER, then performs inference with multiple models, visualizes results with word clouds, and stores outputs in SQLite with downloadable reports.",
    livedemo: "https://huggingface.co/spaces/aradhyapavan/nlp-sentiment-analysis-pretarined-models",
    githublink: "https://github.com/dumplepo/NLP_Sentiment_Analysis.git",
  },
  {
    id: 13,
    title: "AI-Powered Document Intelligence Platform",
    category: "AI, LLM",
    image: "/images/document_intergration.jpg",
    tech: ["LLM Prompt Engineering","Generative AI Software"],
    description: "A Perplexity-style AI assistant that enables users to upload custom documents and query them for accurate, context-aware answers. It uses Retrieval-Augmented Generation (RAG) combined with LLM reasoning to deliver referenced, personalized insights grounded in user-provided data rather than generic responses.",
    livedemo: "https://www.elenaxvora.com/",
    githublink: "https://github.com/dumplepo/AI-Powered_Document_Intelligence_Platform.git",
  },
  {
    id: 14,
    title: "RAG Chatbot / Healthcare AI Copilot",
    category: "AI, RAG, Chatbot",
    image: "/images/RAG_Chatbot.png",
    tech: ["Retrieval Augmented Generation","Chatbot Development","Generative AI","Prompt Engineering","Vector Database"],
    description: "A domain-specific AI copilot built using Retrieval-Augmented Generation (RAG) to deliver citation-backed answers from a large clinical knowledge base. It processes over 1,000 PDFs along with audio and video content, applying vector search, multi-query retrieval, and reranking to ensure accurate, context-aware responses with full source traceability for healthcare-related insights and summaries.",
    livedemo: "https://ondemandpsych.com/",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 15,
    title: "Personalized AI/GPT chatbot",
    category: "AI, Chatbot",
    image: "/images/personlized_chatbot.png",
    tech: ["Chatbot Development", "AI Model Integration", "ChatGPT", "Generative AI", "GPT-4", "API Integration"],
    description: "A custom knowledge-based chatbot built using GPT APIs and LangChain that allows users to query personalized curriculum content. It uses FAISS vector storage for semantic retrieval and similarity search to fetch relevant context before generating responses, enabling accurate, context-aware conversational AI powered by scalable RESTful backend integration.",
    livedemo: "",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 16,
    title: "AI Telegram Assistant Bot",
    category: "AI Agent",
    image: "/images/ai_assistant_telegram.jpg",
    tech: ["AI Agent Development", "AI Bot", "Telegram", "Pinecone", "Gmail"],
    description: "An AI-powered Telegram assistant designed to automate productivity tasks such as research, scheduling, email handling, and content generation. Built with agent-based AI architecture and Pinecone for contextual memory, it integrates with Telegram and Gmail APIs to enable seamless, context-aware task automation through a single conversational interface.",
    livedemo: "",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 17,
    title: "E-learning Metabolic Fitness AI Chatbot",
    category: "AI, Chatbot",
    image: "/images/metaboic_fitness.png",
    tech: ["AI Agent", "AI Chatbot", "RAG", "Medical Transcription"],
    description: "An AI-powered educational chatbot designed for medical trainees, trained on recorded learning sessions to answer repetitive questions with context-aware responses. It uses RAG and medical transcription techniques to retrieve relevant information and reference timestamps from training content, improving knowledge access and learning efficiency.",
    livedemo: "https://www.metabolicfitnesspro.com/",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 18,
    title: "Rejuve Longevity Appt",
    category: "Flutter, AI",
    image: "/images/rejuve_longevity_app.png",
    tech: ["Flutter", "AI", "Health/Fitness", "Wearables", "Real-time sync"],
    description: "Built an AI-powered iOS and Android health and longevity app that calculates biological age from questionnaires and wearable data, delivers personalized health insights and recommendations, and features a pixel-perfect MVVM interface, REST API integrations, and optimized performance.",
    livedemo: "https://www.rejuve.ai/",
    githublink: "",
  },
    {
    id: 19,
    title: "Dstro",
    category: "Referral, Influencer Marketing App",
    image: "/images/dstro.png",
    tech: ["Flutter", "iOS", "Android", "Analytics", "Push Notifications"],
    description: "Built a mobile app that enables influencers and everyday users to earn money by sharing trusted brand and product referrals through SMS, with real-time referral tracking and campaign analytics to measure engagement and improve performance.",
    livedemo: "https://dstro.co/",
    githublink: "https://github.com/dumplepo",
  },
  // {
  //   id: 2,
  //   title: "",
  //   category: "",
  //   image: "/images/nlp.png",
  //   tech: [""],
  //   description: "",
  //   livedemo: "",
  //   githublink: "https://github.com/dumplepo",
  // },

];


export default function Projects() {
  const [items, setItems] = useState(initialProjects);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({ title: "", category: "", image: "", description: "", tech: "" });

  // const addItem = () => {
  //   if (newItem.title && newItem.category) {
  //     setItems([{ 
  //       ...newItem, 
  //       id: Date.now(), 
  //       image: newItem.image || "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop",
  //       tech: newItem.tech.split(",").map(t => t.trim())
  //     }, ...items]);
  //     setNewItem({ title: "", category: "", image: "", description: "", tech: "" });
  //     setIsDialogOpen(false);
  //   }
  // };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <section id="projects" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-16">
        <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white">
          <span className="text-primary">03. </span>PROJECTS
        </h2>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="bg-black/95 border-primary/20 text-white">
            <DialogHeader>
              <DialogTitle className="font-orbitron text-primary">NEW PROJECT</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <Input placeholder="Project Title" value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})} className="bg-white/5 border-white/10" />
              <Input placeholder="Category" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="bg-white/5 border-white/10" />
              <Input placeholder="Image URL (optional)" value={newItem.image} onChange={e => setNewItem({...newItem, image: e.target.value})} className="bg-white/5 border-white/10" />
              <Input placeholder="Technologies (comma separated)" value={newItem.tech} onChange={e => setNewItem({...newItem, tech: e.target.value})} className="bg-white/5 border-white/10" />
              <Textarea placeholder="Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className="bg-white/5 border-white/10" />
              {/* <Button onClick={addItem} className="w-full bg-primary text-black font-orbitron font-bold">PUBLISH PROJECT</Button> */}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {items.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onRemove={() => removeItem(project.id)} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onRemove }: any) {
  return (
    <Dialog>
      <div className="relative group">
        
        <DialogTrigger asChild>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black/50 hover:border-primary/50 transition-all duration-500"
          >
            <div className="aspect-video relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
              />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-2 group-hover:translate-y-0 transition-transform">
              <span className="text-primary font-rajdhani text-sm tracking-wider uppercase mb-2 block">
                {project.category}
              </span>
              <h3 className="text-2xl font-orbitron font-bold text-white mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              {/* <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                {project.tech.map((t: string) => (
                  <span key={t} className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">
                    {t}
                  </span>
                ))}
              </div> */}
            </div>
          </motion.div>
        </DialogTrigger>
      </div>
      
      <DialogContent className="max-w-4xl bg-black/95 border-primary/20 p-0 overflow-hidden text-white">
        <div className="grid md:grid-cols-2 h-full">
           <div className="bg-gray-900 h-64 md:h-full relative overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
           </div>
           <div className="p-8 flex flex-col justify-center space-y-6">
              <div>
                <h3 className="text-3xl font-orbitron font-bold text-white mb-2">{project.title}</h3>
                <p className="text-primary font-rajdhani tracking-wider">{project.category}</p>
              </div>
              
              <p className="text-gray-300 font-space leading-relaxed">
                {project.description}
              </p>

              <div className="space-y-4">
                <h4 className="font-orbitron text-sm text-gray-400">TECHNOLOGIES</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t: string) => (
                    <span key={t} className="px-3 py-1 border border-primary/30 rounded-full text-sm font-rajdhani text-primary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button className="flex-1 bg-primary text-black hover:bg-white font-bold font-orbitron neon-blink-hover vibrate-active">
                  {/* <ExternalLink className="w-4 h-4 mr-2" /> Live Demo */}
                  <a href={project.livedemo} target="_blank" rel="noopener noreferrer">Live Demo</a>
                </Button>
                <Button variant="outline" className="flex-1 border-white/20 hover:bg-white/10 font-orbitron neon-blink-hover vibrate-active">
                  {/* <Github className="w-4 h-4 mr-2" /> Source */}
                  <a href={project.githublink} target="_blank" rel="noopener noreferrer">Source</a>
                </Button>
              </div>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}