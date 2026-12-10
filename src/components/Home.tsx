import TimelineItem, { type TimelineEntry } from "./TimelineItem";
import FooterBar from './FooterBar';
import './Home.css'
import naehas from '../assets/naehas.png'
import trickyleaf from '../assets/trickyleaf.png'
import engineering from '../assets/engineering.png'
import supplementalInstruction from '../assets/supplemental-instruction.jpg'
import fouriele from '../assets/fouriele-admin.mov'
import tcia from '../assets/tcia.jpg'
import uiowa from '../assets/uiowa.png'
import techCenter from '../assets/tech-center.png'

// Most recent first
const timelineData: TimelineEntry[] = [
  {
    date: "May - August 2026",
    title: "Backend Software Engineer Intern at Naehas",
    description: "Joined the backend engineering team in Palo Alto building enterprise software for banking and financial services clients. " +
      "Implemented a custom super-admin API role with tailored ACL permissions for the Configurable Objects APIs, eliminating a 3-tier manual approval process. " +
      "Refactored legacy PUT APIs from a boolean-list structure to a JSON request body following REST best practices, cutting 50+ lines while preserving full unit test coverage. " +
      "Built the Java and SQL backend for an advanced search and filter feature deployed to 250+ internal users and multiple banking clients.",
    image: naehas,
  },
  {
    date: "May - July 2025",
    title: "Full-Stack Software Engineer Intern at TrickyLeaf",
    description: "Worked on application development in Milan, Italy. Helped design and build an IoT system that controls lights through a web interface " +
      "and detects gate lock state in real time using OpenCV on a Raspberry Pi with AWS IoT. Engineered a scheduling and review system for snowboarding " +
      "mentors with Node.js, role-based access control, and SQL-backed lesson booking. Was selected by my supervisor to mentor a fellow intern.",
    image: trickyleaf,
  },
  {
    date: "July 2024",
    title: "Built Fouriele",
    description: "Built a full-stack web app where users guess songs from progressively reconstructed FFT audio signals. The song starts as a few " +
      "humming-like frequencies and gradually reveals the melody. Includes a PostgreSQL-backed stats system and an admin tool that pulls songs from Spotify and YouTube.",
    image: fouriele,
    link: "https://fouriele.com",
    linkLabel: "Visit Fouriele",
  },
  {
    date: "June 2024 - Present",
    title: "Lead Engineering Ambassador",
    description: "Lead and train a team of 20 engineering ambassadors for the College of Engineering, serving as the primary resource for event execution. " +
      "Host and coordinate outreach events for 2,000+ prospective high school students each semester, including the college's flagship admissions event with 500+ attendees.",
    image: engineering,
  },
  {
    date: "June 2024 - May 2025",
    title: "Supplemental Instructor",
    description: "Facilitated collaborative learning sessions for an engineering problem-solving course. Hosted 50+ sessions and worked with " +
      "100+ unique students over the semester, building lesson plans and meeting with professors about course content and student progress.",
    image: supplementalInstruction,
  },
  {
    date: "November 2023 - Present",
    title: "Undergraduate Research Assistant - Bioimaging & Deep Learning",
    description: "Research with Dr. Reinhard Beichel on quantitative PET/CT image analysis for oropharyngeal cancer. Using data from The Cancer Imaging Archive (TCIA), " +
      "I build neural networks to predict patient outcomes and identify the image features driving those predictions, reaching a c-index of 0.95, " +
      "and streamlined the pipeline so new datasets can be integrated efficiently.",
    image: tcia,
  },
  {
    date: "August 2023",
    title: "Started at the University of Iowa",
    description: "Began a B.S.E. in Computer Science and Computer Engineering (May 2027), continuing into an M.S.E. in Biomedical Engineering (May 2028). " +
      "My focus is machine learning and bioimaging, with coursework in Machine Learning, Deep Learning in Medical Imaging, Data Structures, and Software Development.",
    image: uiowa,
  },
  {
    date: "August 2022 - May 2023",
    title: "Technology Department Internship",
    description: "Worked in the Technology Center at Lockport Township High School, providing IT support by troubleshooting and repairing Chromebooks, " +
      "resolving technical issues, and assisting teachers with technology needs. Also gained experience in videography and business administration " +
      "through school events and departmental tasks.",
    image: techCenter,
  },
];

const Home = () => {
  return (
    <div className="home-tab">
      <section className="py-16 px-6">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex flex-row items-start justify-center gap-8 mb-16">
            <h1 className="text-4xl font-bold text-gray-200 text-left whitespace-nowrap">
              Welcome!
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl text-left">
              I'm a Computer Science and Computer Engineering student at the University of Iowa with experience in backend and full-stack software engineering, machine learning, and medical image analysis. Outside of engineering I enjoy music, running, and games, and I'm always looking for projects and challenges that combine them.
            </p>
          </div>

          <div className="relative max-w-[80rem] mx-auto">
            {timelineData.map((item, index) => (
              <TimelineItem key={item.title} {...item} index={index} />
            ))}
          </div>
        </div>
      </section>
      <FooterBar />
    </div>
  );
};

export default Home;
