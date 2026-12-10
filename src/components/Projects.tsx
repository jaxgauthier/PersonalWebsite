import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef, useEffect } from "react";
import FooterBar from './FooterBar';
import fouriele from '../assets/fouriele-user.mp4';
import tcia from '../assets/tcia.jpg';
import classification from '../assets/dlmi-classification.png';
import tetris from '../assets/tetris.mov';
import smartpong from '../assets/smartpong.png';
import './Projects.css';

interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  media?: string;
  mediaType?: 'video' | 'image';
  websiteLink?: string;
  websiteLabel?: string;
  githubLink?: string;
}

// Most recent / most significant first
const projects: Project[] = [
  {
    title: "Fouriele (Frequent Listener)",
    category: "Full-Stack Software",
    description: "A full-stack web app where users guess songs from progressively reconstructed FFT audio signals. Each song is broken down with the Fast Fourier Transform and rebuilt from its 100–1000 most important frequencies, starting as a humming-like sound and gradually revealing the melody. A PostgreSQL schema tracks user stats, song analytics, and game progress across sessions. An admin interface uses the Spotify and YouTube APIs to streamline song ingestion and automate the FFT/inverse FFT transformations that generate each composite signal.",
    technologies: ["Python", "React", "PostgreSQL", "FFT / Audio Processing", "Spotify API", "YouTube API"],
    media: fouriele,
    mediaType: 'video',
    websiteLink: "https://fouriele.com",
    websiteLabel: "Visit Fouriele",
    githubLink: "https://github.com/jaxgauthier/FrequentListener",
  },
  {
    title: "Mednote",
    category: "Full-Stack Software",
    description: "A full-stack web application where users upload doctors' notes and view a personal health timeline, including past visits, medications, allergies, and upcoming appointments. spaCy NLP pipelines automatically extract the key medical information from each note and update the database.",
    technologies: ["Django", "React", "Python", "spaCy", "NLP"],
  },
  {
    title: "PET/CT Image Analysis Research",
    category: "Bioimaging & Deep Learning",
    description: "Undergraduate research with Dr. Reinhard Beichel on quantitative PET/CT image analysis algorithms for oropharyngeal cancer. Using data from The Cancer Imaging Archive (TCIA), I build and evaluate neural networks that predict patient outcomes, reaching a c-index of 0.95, and identify the image features driving those predictions. I also streamlined the data pipeline so new datasets can be integrated efficiently, and use 3D Slicer to visualize volumetric imaging data and DICOM-RT structure sets.",
    technologies: ["Python", "PyTorch", "Neural Networks", "3D Slicer", "Medical Imaging"],
    media: tcia,
    mediaType: 'image',
  },
  {
    title: "3D Medical Image Classification CNN",
    category: "Deep Learning in Medical Imaging",
    description: "An end-to-end 3D medical image classification pipeline built with PyTorch, SimpleITK, and MONAI. Preprocessing standardizes NIfTI volumes with orientation correction, resampling, z-score normalization, and uniform sizing, backed by a custom cache for fast loading. A lightweight 3-layer 3D CNN (~135k parameters) was trained with class balancing, data augmentation, weighted sampling, and early stopping, then evaluated with precision, recall, F1, confusion matrices, and ROC curves. Test accuracy ranged from 62% to 75% depending on image size and training configuration.",
    technologies: ["PyTorch", "MONAI", "SimpleITK", "3D CNN", "Image Processing"],
    media: classification,
    mediaType: 'image',
  },
  {
    title: "Animal Species Classifier",
    category: "Neural Network Model",
    description: "A multi-class image classification model that identifies 90 animal species, trained on a Kaggle dataset of 5,400 images. Uses a ResNet-18 architecture with transfer learning, optimized with Skorch and cross-entropy loss. Reached 78.4% test accuracy and was further validated on manually collected images to make sure the test cases were reliable.",
    technologies: ["Python", "PyTorch", "Skorch", "ResNet-18", "Transfer Learning"],
  },
  {
    title: "Duo-Tetris",
    category: "Embedded Systems | Firmware",
    description: "A two-board Tetris game running on dual ATmega328P microcontrollers that communicate over hardware UART. The core game logic, written in embedded C, covers collision detection, rotation matrices, and gravity, driven by a non-blocking loop that polls inputs every 20 ms and applies gravity every 25 cycles to eliminate input lag. A custom character-rendering system uses the LCD's CGRAM to double the display's effective vertical resolution from 2 rows to 4, fitting a fully rendered game onto a 16x2 HD44780 LCD.",
    technologies: ["C", "AVR / ATmega328P", "UART", "HD44780 LCD", "Embedded Systems"],
    media: tetris,
    mediaType: 'video',
  },
  {
    title: "SmartPong",
    category: "Internet of Things",
    description: "An automated stat-tracking system for cup pong. A real-time computer vision pipeline in Python and OpenCV detects made shots by comparing camera frames against expected cup states, using on-demand single-frame capture instead of continuous streaming to keep compute load low. Two Raspberry Pi edge devices talk to a central Node.js/Express server over Wi-Fi, and I debugged that link to keep data exchange reliable and low-latency during live games. Backed by 20+ test methods.",
    technologies: ["Python", "OpenCV", "Raspberry Pi", "Node.js", "Express", "IoT"],
    media: smartpong,
    mediaType: 'image',
    githubLink: "https://github.com/jaxgauthier/SmartPong",
  },
];

const ProjectMedia = ({ project, inView }: { project: Project; inView: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (project.mediaType !== 'video') return;
    if (inView) {
      videoRef.current?.play().catch(() => {
        // Autoplay can be blocked by the browser; the user can still press play.
      });
    } else {
      videoRef.current?.pause();
    }
  }, [inView, project.mediaType]);

  if (!project.media) {
    return (
      <div className="w-full aspect-video rounded-lg bg-gradient-to-br from-blue-900/60 to-slate-900 flex items-center justify-center">
        <span className="text-2xl font-bold text-blue-200/80 text-center px-4">{project.title}</span>
      </div>
    );
  }

  return project.mediaType === 'video' ? (
    <video ref={videoRef} src={project.media} className="w-full h-auto rounded-lg" controls muted loop playsInline />
  ) : (
    <img src={project.media} alt={project.title} className="w-full h-auto rounded-lg" />
  );
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="bg-slate-800/90 rounded-xl shadow-lg overflow-hidden border border-slate-700/50"
    >
      <div className="p-4">
        <div className="mb-4">
          <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/30">
            <ProjectMedia project={project} inView={inView} />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-200 mb-0.5">{project.title}</h2>
          <div className="text-xs font-semibold uppercase tracking-wide text-blue-300 mb-2">{project.category}</div>
          <p className="text-gray-300 text-xs mb-3 leading-relaxed">{project.description}</p>

          <div className="mb-3">
            <h3 className="text-sm font-semibold text-gray-200 mb-2">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-900/50 text-blue-200 px-2 py-1 rounded-full text-xs font-medium border border-blue-700/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.websiteLink && (
              <a
                href={project.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-700 text-white px-4 py-2 text-sm rounded-lg hover:bg-blue-600 transition-colors duration-200 inline-flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {project.websiteLabel ?? "Visit Site"}
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-700 text-white px-4 py-2 text-sm rounded-lg hover:bg-slate-600 transition-colors duration-200 inline-flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
                View on GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

function Projects() {
  return (
    <div className="projects-tab">
      <div className="max-w-[90rem] mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-200 mb-4">Projects & Research</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A selection of my software, machine learning, embedded, and research work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
      <FooterBar />
    </div>
  );
}

export default Projects;
