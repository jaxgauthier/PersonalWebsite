import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef } from "react";

export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
  image?: string;
  link?: string;
  linkLabel?: string;
}

interface TimelineItemProps extends TimelineEntry {
  index: number;
}

const isVideo = (src?: string) => !!src && /\.(mov|mp4)$/i.test(src);

const TimelineItem = ({ date, title, description, image, link, linkLabel, index }: TimelineItemProps) => {
  const controls = useAnimation();
  const imageControls = useAnimation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ref, inView] = useInView({
    threshold: .1,
    triggerOnce: false,
  });
  const isEven = index % 2 === 0;

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: "easeOut" }
      });
      imageControls.start({
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: "easeOut", delay: 0.2 }
      });
      
      // Play video when it comes into view
      if (isVideo(image)) {
        videoRef.current?.play().catch(error => {
          console.log('Video autoplay failed:', error);
        });
      }
    } else {
      controls.start({
        opacity: 0,
        x: isEven ? -150 : 150,
        transition: { duration: 0.5, ease: "easeIn" }
      });
      imageControls.start({
        opacity: 0,
        x: isEven ? 150 : -150,
        transition: { duration: 0.5, ease: "easeIn" }
      });
      
      // Pause video when it goes out of view
      if (isVideo(image)) {
        videoRef.current?.pause();
      }
    }
  }, [inView, controls, imageControls, isEven, image]);

  return (
    <div ref={ref} className="relative pb-32 mb-6">
      {/* Timeline line */}
      <div className="absolute left-1/2 top-0 w-[2px] h-full bg-blue-600/50 transform -translate-x-1/2 last:h-[50%]" />
      
      {/* Timeline dot */}
      <div className={`absolute left-1/2 top-0 w-3 h-3 rounded-full bg-blue-400 shadow-md 
                    transform -translate-x-1/2 transition-transform duration-300
                    ${inView ? 'scale-150' : 'scale-100'}`} />
      
      {/* Description Content - Always on the even/odd side */}
      <motion.div 
        animate={controls}
        initial={{ opacity: 0, x: isEven ? -150 : 150 }}
        className={`${isEven ? 'mr-[calc(50%+1.5rem)]' : 'ml-[calc(50%+1.5rem)]'} 
                   ${isEven ? 'ml-6' : 'mr-6'}
                   max-w-[calc(42%)] w-full`}
      >
        <div className={`bg-slate-800/90 rounded-lg shadow-md p-5 transition-shadow duration-300 border border-slate-700/50
                      ${inView ? 'shadow-xl' : 'shadow-md'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-blue-300 bg-blue-900/40 px-2 py-0.5 rounded-full border border-blue-700/30">{date}</span>
          </div>
          <h3 className="text-lg font-bold !text-gray-200 mb-1.5 break-words">{title}</h3>
          <p className="!text-gray-300 text-sm leading-snug break-words">{description}</p>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-3 text-sm font-medium text-blue-300 hover:text-blue-200 transition-colors"
            >
              {linkLabel ?? "Learn more"}
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
      </motion.div>

      {/* Media - Always on the opposite side from description */}
      {image && (
        <motion.div
          animate={imageControls}
          initial={{ opacity: 0, x: isEven ? 150 : -150 }}
          className={`absolute ${isEven ? 'top-12' : 'top-6'} 
                     ${isEven ? 'left-[calc(50%+1.5rem)]' : 'right-[calc(50%+1.5rem)]'}
                     ${isEven ? 'right-6' : 'left-6'}
                     max-w-[calc(42%)] w-full`}
        >
          <div className={`bg-slate-800/90 rounded-lg shadow-md p-2 transition-shadow duration-300 border border-slate-700/50
                       ${inView ? 'shadow-xl' : 'shadow-md'} overflow-hidden`}>
            {isVideo(image) ? (
              <video 
                ref={videoRef}
                src={image} 
                className="rounded-md w-full h-auto max-h-[240px] object-contain"
                controls
                muted
                loop
              />
            ) : (
              <img 
                src={image} 
                alt={title} 
                className="rounded-md w-full h-auto max-h-[240px] object-contain"
              />
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TimelineItem;
