import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { BlurFade } from '@/components/ui/blur-fade';
import { BorderBeam } from '@/components/ui/border-beam';

const IMAGES = [
  {
    src: '/hero-ai.jpg',
    alt: 'AI Neural Network',
    title: 'Neural Sarcasm Engine',
    desc: 'Powered by 3 AM overthinking and zero sleep',
    span: 'md:col-span-2 md:row-span-2',
    height: 'h-[250px] md:h-full',
  },
  {
    src: '/code-matrix.jpg',
    alt: 'Code on screen',
    title: 'StackOverflow PhD',
    desc: '10,000 answers copied, 3 understood',
    span: '',
    height: 'h-[250px]',
  },
  {
    src: '/robot-face.jpg',
    alt: 'Robot face',
    title: 'AI Interview Coach',
    desc: 'Said "I know Kubernetes" — still googles kubectl',
    span: '',
    height: 'h-[250px]',
  },
  {
    src: '/developer-setup.jpg',
    alt: 'Developer workspace',
    title: 'Deploy & Pray Setup',
    desc: '143 Chrome tabs, 0 productivity',
    span: '',
    height: 'h-[250px]',
  },
  {
    src: '/chai-culture.jpg',
    alt: 'Chai culture',
    title: 'Chai Dependency',
    desc: 'Blood type: Masala Chai Positive',
    span: '',
    height: 'h-[250px]',
  },
];

function ImageCard({ image, index }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 250, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 250, damping: 25 });
  const scale = useSpring(1, { stiffness: 300, damping: 25 });

  return (
    <BlurFade delay={index * 0.1} inView>
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => {
          const rect = cardRef.current?.getBoundingClientRect();
          if (!rect) return;
          mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
          mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => { mouseX.set(0); mouseY.set(0); scale.set(1); }}
        onMouseEnter={() => scale.set(1.02)}
        style={{ rotateX, rotateY, scale, transformStyle: 'preserve-3d' }}
        className={`relative group overflow-hidden rounded-2xl cursor-pointer ${image.span} ${image.height}`}
      >
        <BorderBeam size={200} duration={10} delay={index * 2} colorFrom="rgba(6,182,212,0.2)" colorTo="rgba(139,92,246,0.2)" />

        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={image.src} alt={image.alt} className="w-full h-full object-cover" loading="lazy" />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

        <motion.div
          style={{ transform: 'translateZ(20px)' }}
          className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10"
        >
          <motion.h3
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl font-bold text-white mb-1"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {image.title}
          </motion.h3>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.4, duration: 0.5 }}
            viewport={{ once: true }}
            className="text-sm text-slate-400"
          >
            {image.desc}
          </motion.p>
        </motion.div>

        <motion.div
          className="absolute top-3 right-3 z-10"
          initial={{ opacity: 0, scale: 0.5 }}
          whileHover={{ opacity: 1, scale: 1 }}
        >
          <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </BlurFade>
  );
}

export default function ImageShowcase() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const springY = useSpring(parallaxY, { stiffness: 100, damping: 30 });

  return (
    <section ref={sectionRef} id="showcase" className="px-6 py-24">
      <motion.div style={{ y: springY }} className="mx-auto max-w-6xl">
        <BlurFade delay={0} inView>
          <div className="mb-12">
            <p className="text-xs font-mono text-cyan-500 uppercase tracking-[0.2em] mb-3">Behind the Chaos</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Visual Journey
            </h2>
            <p className="mt-3 text-sm text-slate-500 max-w-lg">
              A visual journey through the tech stack, the culture, and the questionable life choices.
            </p>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {IMAGES.map((image, i) => (
            <ImageCard key={i} image={image} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
