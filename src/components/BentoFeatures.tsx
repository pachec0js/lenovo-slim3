import { motion } from 'framer-motion';
import { Cpu, WifiHigh, CheckCircle, ShieldCheck } from '@phosphor-icons/react';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE },
  }),
};

export default function BentoFeatures() {
  return (
    <section id="features" className="py-32 px-6 w-full bg-stone-50">
      <div className="max-w-[1400px] mx-auto w-full">

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-950 font-sans">
            Projetado para Produtividade.
          </h2>
          <p className="text-zinc-500 text-lg mt-4 max-w-2xl text-balance">
            Abandone os pesos pesados. O Slim 3 traz um chassi redesenhado com características que rivalizam os topos de linha.
          </p>
        </motion.div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">

          {/* Card 1: Processor Highlight (Span 2) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover={{ y: -4 }}
            viewport={{ once: true }}
            custom={0}
            className="md:col-span-2 relative overflow-hidden bg-white rounded-[2.5rem] p-10 border border-slate-200/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <Cpu size={48} weight="duotone" className="text-primary" />
              <div>
                <h3 className="text-2xl font-bold text-zinc-950 mb-2">Desempenho AMD Ryzen™</h3>
                <p className="text-zinc-500 font-medium leading-relaxed max-w-md text-balance">
                  A nova série 7000 oferece um salto geracional em arquitetura, permitindo executar várias tarefas pesadas simultaneamente sem o menor travamento.
                </p>
              </div>
            </div>
            {/* Perpetual micro-interaction background element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="absolute -bottom-1/2 -right-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none"
            />
          </motion.div>

          {/* Card 2: Connectivity */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover={{ y: -4 }}
            viewport={{ once: true }}
            custom={0.1}
            className="relative overflow-hidden bg-white rounded-[2.5rem] p-10 border border-slate-200/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] flex flex-col justify-between"
          >
            <WifiHigh size={40} weight="bold" className="text-zinc-400" />
            <div>
              <h3 className="text-xl font-bold text-zinc-950 mb-2">Wi-Fi 6 Rápido</h3>
              <p className="text-zinc-500 text-sm font-medium">Conectividade de ponta para videochamadas sem interrupção.</p>
            </div>

            {/* Ping animation component */}
            <div className="absolute top-10 right-10 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
          </motion.div>

          {/* Card 3: Windows 11 */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover={{ y: -4 }}
            viewport={{ once: true }}
            custom={0.2}
            className="relative overflow-hidden bg-primary rounded-[2.5rem] p-10 border border-primary/50 shadow-[0_20px_40px_-15px_rgba(41,78,149,0.3)] flex flex-col justify-between text-white"
          >
            <ShieldCheck size={40} weight="duotone" className="text-white/80" />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Windows 11 Home</h3>
              <p className="text-white/70 text-sm font-medium">Segurança nativa avançada para proteger seus dados pessoais e fluxo de trabalho.</p>
            </div>
          </motion.div>

          {/* Card 4: Battery & Screen (Span 2) */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover={{ y: -4 }}
            viewport={{ once: true }}
            custom={0.3}
            className="md:col-span-2 relative overflow-hidden bg-zinc-950 rounded-[2.5rem] p-10 border border-zinc-800 shadow-2xl flex flex-col items-center justify-center text-center"
          >
            {/* Infinite Horizontal Carousel Fake UI */}
            <div className="absolute top-0 left-0 w-[200%] h-full flex items-center opacity-10 pointer-events-none">
               <motion.div
                 animate={{ x: ["0%", "-50%"] }}
                 transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                 className="flex gap-8 text-9xl font-bold whitespace-nowrap"
               >
                 <span>DOLBY AUDIO • TELA IPS LCD • CARREGAMENTO RÁPIDO • </span>
                 <span>DOLBY AUDIO • TELA IPS LCD • CARREGAMENTO RÁPIDO • </span>
               </motion.div>
            </div>

            <div className="relative z-10 flex flex-col items-center max-w-lg">
              <CheckCircle size={48} weight="fill" className="text-emerald-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Experiência Imersiva Garantida</h3>
              <p className="text-zinc-400 font-medium">
                Áudio calibrado via Dolby Audio™, visuais amplos no painel IPS de 15″ e tecnologia Rapid Charge para quando você precisar de autonomia em poucos minutos.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
