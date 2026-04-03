import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hook into scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  const videoScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Avoid running expensive video updates if we are on mobile
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    if (videoRef.current && videoRef.current.duration) {
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = latest * videoRef.current.duration;
        }
      });
    }
  });

  // Ensure video loads metadata so duration is available
  useEffect(() => {
    const video = videoRef.current;
    if (video && typeof window !== 'undefined' && window.innerWidth >= 768) {
      video.load();
    }
  }, []);

  return (
    // The container height determines how long the scroll lasts on desktop (300vh). On mobile, we set it to 100dvh to disable sticky scroll duration.
    <section ref={containerRef} className="relative h-[100dvh] md:h-[300vh] w-full bg-white" id="overview">

      {/* Sticky viewport that stays locked until we scroll past container height */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col bg-white">

        {/* Text Overlay (Forçado no topo da tela, isolado do vídeo) */}
        <motion.div
          style={{ opacity: textOpacity, y: textY, scale: textScale }}
          className="absolute top-[130px] lg:top-[16dvh] left-0 right-0 z-20 w-full px-6 flex flex-col items-center text-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 bg-white/70 backdrop-blur-md shadow-sm text-xs font-semibold tracking-wide uppercase text-zinc-600 mb-6 mt-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Experiência Cinemática Imersiva
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-sans tracking-tighter leading-none text-zinc-900 text-balance drop-shadow-sm"
          >
            Mergulhe na <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">
              realidade do Slim.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-lg md:text-xl text-zinc-600 font-medium max-w-[50ch] text-balance drop-shadow-sm"
          >
            Role para ver os detalhes do hardware. O movimento acompanha inteiramente a sua ação.
          </motion.p>
        </motion.div>

        {/* Background Image for Mobile (Aparece o notebook estático no mobile) */}
        <div className="absolute bottom-0 left-0 right-0 h-[65dvh] w-full flex md:hidden justify-center items-end pb-8 pointer-events-none">
          <img
            src="/imgs/note.png"
            alt="Lenovo IdeaPad Slim 3"
            className="w-[90%] max-w-[400px] h-auto object-contain drop-shadow-2xl mix-blend-multiply"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 70%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 70%, transparent 100%)"
            }}
          />
        </div>

        {/* Background Video (Com máscara avançada e blend mode para o fundo desaparecer, aparece apenas a partir de tablets) */}
        <div className="hidden md:flex absolute bottom-0 left-0 right-0 h-[50dvh] lg:h-[55dvh] 2xl:h-[65dvh] w-full justify-center items-end pb-4 lg:pb-8 pointer-events-none">
          <motion.video
            ref={videoRef}
            src="/videos/videoNote.mp4"
            // Forçamos o elemento a ter exatamente a proporção 16:9 (aspect-video). 
            // Dessa forma as bordas da máscara CSS batem perfeitamente nas bordas do vídeo.
            className="w-auto max-w-full h-full aspect-video object-cover mix-blend-multiply"
            style={{
              scale: videoScale,
              // Máscara radial que desvanece as extremidades nativas do vídeo (100% transparente na borda)
              WebkitMaskImage: "radial-gradient(55% 55% at 50% 50%, black 65%, transparent 100%)",
              maskImage: "radial-gradient(55% 55% at 50% 50%, black 65%, transparent 100%)"
            }}
            muted
            playsInline
            preload="auto"
            crossOrigin="anonymous"
          />
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          // Hide on mobile as there's no sticky scrolling anyway
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-4 text-zinc-400 z-30 pointer-events-none"
        >
          <span className="text-xs font-bold uppercase tracking-widest">Role para controlar</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-400 to-transparent" />
        </motion.div>

      </div>
    </section>
  );
}
