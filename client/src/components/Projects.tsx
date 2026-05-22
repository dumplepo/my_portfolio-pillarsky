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
    image: "/images/LLM-toolchain.jpg",
    tech: ["LangChain", "FastAPI", "Artificial Intelligence", "Machine Learning", "Python"],
    description: "Toolchain for LLMs built on LangChain, providing a flexible framework for document processing, retrieval-augmented generation (RAG), and model evaluation.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/LLM_Toolchain.git",
  },
  {
    id: 2,
    title: "Enhanced Feedback Analysis System",
    category: "AI Agent",
    image: "/images/agentic.png",
    tech: ["Python", "Flask (REST + SSE)", "Mistral + Phidata (Agentic)", "LangChain (RAG)", "FAISS", "all-MiniLM-L6-v2", "Pandas", "Bootstrap", "Jinja2"],
    description: "A multi-agent NLP platform that extracts rich, structured insights from customer feedback. Beyond basic sentiment analysis, it performs NER, Sentiment Quintuple Extraction, Coreference Resolution, and Comparative Opinion Mining — powered by agentic LLM workflows.",
    livedemo: "https://bits-dissertation-project-sra-2fdf8c78ca1c.herokuapp.com/",
    githublink: "https://github.com/dumplepo/Enhanced_Feedback_Analysis_System",
  },
  {
    id: 3,
    title: "Intelligent Video Object Detection",
    category: "Computer Vision",
    image: "/images/object_detection.png",
    tech: ["Computer Vision","Python","Qt Framework","YOLO","Object Detection"],
    description: "Recognify AI is a high-performance computer vision suite built with PyQt6 and Ultralytics, featuring advanced YOLOv8–v11 and RT-DETR detection with pixel-level segmentation, real-time UI customization, automated PDF reporting, GPU/CUDA acceleration with thread-safe async processing, and a premium dashboard with sub-pixel zoom and drag-and-drop media support.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/LLM_Toolchain.git",
  },
  {
    id: 4,
    title: "AI Tennis Match Analyzer",
    category: "Compter Vision",
    image: "/images/ai_tennis.jpg",
    tech: ["Computer Vision","YOLO","Object Detection & Tracking","Python"],
    description: "Built an end-to-end computer vision system for tennis match analysis, using **YOLOv8** for player detection, a fine-tuned YOLO model for precise ball tracking, and a **ResNet-based CNN** to detect 14 court keypoints for perspective transformation. The GPU-accelerated system generates broadcast-ready 1080p video with shot speed, player movement, rally stats, and performance analytics.",
    livedemo: "https://resume-screening-ai-ct5hlbyrzyu78bf7gvrguc.streamlit.app",
    githublink: "https://github.com/dumplepo/Resume_screening_ai.git",
  },
  {
    id: 5,
    title: "Realtime badminton AI in Action",
    category: "Computer Vision",
    image: "/images/badminton.jpg",
    tech: ["Image Processing","Deep Learning","Computer Vision","Python","OpenCV"],
    description: "Developed a cutting-edge real-time **Badminton AI tracking system** using advanced computer vision, enabling seamless match analysis with just a single camera and processing hardware. The system supports both live and recorded footage, delivering accurate real-time tracking and detailed performance analytics for badminton matches.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/Realtime_badminton_AI_in_Action.git",
  },
  {
    id: 6,
    title: "Resume Screening AI",
    category: "ML",
    image: "/images/resume.png",
    tech: ["Groq API", "LLaMA3", "Streamlit", "Python", "FastAPI", "PyMuPDF", "OCR", "JSON Schema"],
    description: "This AI resume screening tool enables companies to conduct recruitment faster and smarter by utilizing OCR technology to scan resumes and LLaMA 3 to interpret their content, thereby rapidly evaluating and categorizing applicants (as finalists, on hold, or rejected).",
    livedemo: "https://resume-screening-ai-ct5hlbyrzyu78bf7gvrguc.streamlit.app",
    githublink: "https://github.com/dumplepo/Resume_screening_ai.git",
  },
  {
    id: 7,
    title: "AI Volleyball Commentator Agent",
    category: "AI Agent, Computer Visioin",
    image: "/images/ai_agent_computer_visoin.png",
    tech: ["Computer Vision","Large Language Model","AI Agent Development","Sports","Machine Learning"],
    description: "Built an autonomous **AI sports commentary agent** for live volleyball that tracks players, the ball, and court lines in real time using computer vision, then converts structured match data into natural, broadcast-ready commentary with an **LLM**. The system recognizes actions, evaluates play quality, maintains rally context, and runs fully autonomously with a sport-agnostic architecture adaptable to tennis, padel, and football.",
    livedemo: "",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 8,
    title: "Optical Character Recognition (OCR)",
    category: "Computer Vision",
    image: "/images/ocr.jpg",
    tech: ["Computer Vision","OCR Algorithm","Python","Machine Learning","Deep Learning"],
    description: "Developed an **OCR-based text extraction system** using **PyTesseract** to accurately extract text from images and PDF documents. Built with **Python** and powered by **computer vision** and **machine learning** techniques, the solution enables efficient document digitization, text recognition, and automated data extraction.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/OCR-based_text_extraction_system.git",
  },
  {
    id: 9,
    title: "Image to text OCR project | Computer Vision | PyTesseract",
    category: "Computer Vision",
    image: "/images/iamge2text.jpg",
    tech: ["Tesseract OCR","Machine Learning","Computer Vision","Deep Learning","Python"],
    description: "Developed an **OCR-based text extraction application** using **Python, PIL (Pillow), OpenCV, PyTesseract,** and **Tkinter** to extract text from images with improved accuracy. The application includes a user-friendly GUI for uploading images, preprocessing them through grayscale conversion, thresholding, and optional denoising, then displaying the extracted text efficiently.",
    livedemo: "",
    githublink: "https://github.com/dumplepo/Image_to_text_OCR_project.git",
  },
  {
    id: 10,
    title: "AI-powered chatbot act as an intelligent agent for customer support",
    category: "AI, ML",
    image: "/images/AI-chatbot.jpg",
    tech: ["AI Chatbot","AI Agent Development","Artificial Intelligence","Machine Learning"],
    description: "Developed an advanced **AI-powered chatbot agent** for customer support and sales, capable of handling complex queries, delivering personalized responses, and being trained on company-specific knowledge. Built using **AI, machine learning,** and **agent-based systems**, the solution improves customer engagement, automates support workflows, and enhances sales interactions.",
    livedemo: "https://upchat.io/",
    githublink: "https://github.com/dumplepo/AI_powered_chatbot.git",
  },
  {
    id: 11,
    title: "Agricultural Intelligence Platform",
    category: "AI, Computer Vision",
    image: "/images/agricultural.jpg",
    tech: ["Computer Vision","PyTorch","Python","Geospatial Data","Satellite Image"],
    description: "Developed an **AI-powered agricultural intelligence system** that fuses data from **mobile devices, drones, and satellite imagery** into a unified platform to enable real-time crop monitoring and decision-making. Built using **Python, PyTorch, computer vision, and geospatial data processing**, the system detects crop issues and delivers actionable insights to improve farm productivity.",
    livedemo: "https://smartaisolutions.net/",
    githublink: "https://github.com/dumplepo/Agricultural_Intelligence_Platform.git",
  },
  {
    id: 12,
    title: "NLP Sentiment Analysis",
    category: "NLP ML",
    image: "/images/nlp.png",
    tech: ["Python", "FLASK", "TRANSFORMERS", "PYTORCH"],
    description: "An interactive Flask web app for sentiment and emotion analysis using pretrained Transformer models. It applies a full NLP pipeline (cleaning, tokenization, lemmatization, POS, NER), runs inference with multiple models, generates a word cloud, persists results in SQLite, and provides a downloadable analysis report.",
    livedemo: "https://huggingface.co/spaces/aradhyapavan/nlp-sentiment-analysis-pretarined-models",
    githublink: "https://github.com/dumplepo/NLP_Sentiment_Analysis.git",
  },
  {
    id: 13,
    title: "AI-Powered Document Intelligence Platform",
    category: "AI, LLM",
    image: "/images/document_intergration.jpg",
    tech: ["LLM Prompt Engineering","Generative AI Software"],
    description: "Built a **Perplexity-style AI assistant** that allows users to upload custom documents and receive accurate, referenced answers instead of generic responses. The system leverages **RAG (Retrieval-Augmented Generation)** and **LLM reasoning** to deliver personalized, context-aware insights based on user-provided data.",
    livedemo: "https://www.elenaxvora.com/",
    githublink: "https://github.com/dumplepo/AI-Powered_Document_Intelligence_Platform.git",
  },
  {
    id: 14,
    title: "RAG Chatbot / Healthcare AI Copilot",
    category: "AI, RAG, Chatbot",
    image: "/images/RAG_Chatbot.png",
    tech: ["Retrieval Augmented Generation","Chatbot Development","Generative AI","Prompt Engineering","Vector Database"],
    description: "Built an **AI Knowledge Base Chatbot using RAG** that ingests 1,000+ PDFs along with 100+ videos and audio notes from a US psychotherapist, enabling accurate, citation-backed responses grounded in real clinical material. Implemented **multi-query retrieval, vector search, and Cohere v3.5 reranking**, with **GPT-based structured outputs** for clinical summaries, treatment options, and risk checks with full source traceability. Deployed as a **Python backend SaaS with paid subscriptions**, focused on reliable, context-aware generative AI reasoning.",
    livedemo: "https://ondemandpsych.com/",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 15,
    title: "Personalized AI/GPT chatbot",
    category: "AI, Chatbot",
    image: "/images/personlized_chatbot.png",
    tech: ["Chatbot Development", "AI Model Integration", "ChatGPT", "Generative AI", "GPT-4", "API Integration"],
    description: "Built a **Custom Knowledge Base Chatbot** using **GPT APIs and LangChain**, enabling students to query personalized curriculum content with accurate, context-aware answers. The system uses **FAISS vector storage** with embedded curriculum data and performs similarity search to retrieve relevant context before generating responses via GPT models. Built in **Python with RESTful API integration**, it delivers scalable, retrieval-based conversational AI using modern generative AI techniques.",
    livedemo: "",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 16,
    title: "AI Telegram Assistant Bot",
    category: "AI Agent",
    image: "/images/ai_assistant_telegram.jpg",
    tech: ["AI Agent Development", "AI Bot", "Telegram", "Pinecone", "Gmail"],
    description: "Built an **advanced AI assistant Telegram bot** designed to automate daily productivity tasks, including research, calendar management, email handling, and social media content generation. Developed using **AI agent frameworks with Pinecone integration**, enabling intelligent memory and context-aware responses. The system connects with **Telegram and Gmail APIs** to streamline communication and task automation within a single conversational interface.",
    livedemo: "",
    githublink: "https://github.com/dumplepo",
  },
  {
    id: 17,
    title: "E-learning Metabolic Fitness AI Chatbot",
    category: "AI, Chatbot",
    image: "/images/metaboic_fitness.png",
    tech: ["AI Agent", "AI Chatbot", "RAG", "Medical Transcription"],
    description: "Developed an **E-learning Metabolic Fitness AI Chatbot** for medical trainees, trained on recorded sessions to answer repetitive questions with accurate, context-aware responses. Built using **RAG and medical transcription**, the chatbot references relevant timestamps from training content, improving learning efficiency and knowledge accessibility.",
    livedemo: "https://www.metabolicfitnesspro.com/",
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