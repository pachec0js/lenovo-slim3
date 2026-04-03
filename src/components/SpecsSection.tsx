import { motion } from 'framer-motion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
import { Cpu, HardDrive, Desktop, BatteryCharging, Scales, Memory } from '@phosphor-icons/react';

const specs = [
  {
    icon: Cpu,
    label: 'Processador',
    value: 'AMD Ryzen™ 5 7520U',
    sub: '4 núcleos / 8 threads — até 4.5 GHz',
  },
  {
    icon: Memory,
    label: 'Memória RAM',
    value: '8 GB DDR5',
    sub: 'Expansível até 16 GB',
  },
  {
    icon: HardDrive,
    label: 'Armazenamento',
    value: 'SSD M.2 PCIe 512 GB',
    sub: 'NVMe — leitura até 3500 MB/s',
  },
  {
    icon: Desktop,
    label: 'Tela',
    value: '15.6″ IPS FHD',
    sub: '1920 × 1080 px — anti-reflexo',
  },
  {
    icon: BatteryCharging,
    label: 'Bateria',
    value: '47 Wh — Rapid Charge',
    sub: '80% de carga em aproximadamente 1 hora',
  },
  {
    icon: Scales,
    label: 'Peso',
    value: '1.62 kg',
    sub: 'Chassi ultrafino em alumínio reciclado',
  },
];

export default function SpecsSection() {
  return (
    <section id="specs" className="py-32 px-6 w-full bg-white">
      <div className="max-w-[1400px] mx-auto w-full">

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Especificações</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-950 font-sans">
            Hardware que fala por si.
          </h2>
          <p className="text-zinc-500 text-lg mt-4 max-w-2xl text-balance">
            Cada componente foi escolhido para equilibrar performance real e eficiência energética no dia a dia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 rounded-3xl overflow-hidden border border-slate-100">
          {specs.map(({ icon: Icon, label, value, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className="bg-white px-8 py-10 flex flex-col gap-4 hover:bg-stone-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center">
                <Icon size={22} weight="duotone" className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-1">{label}</p>
                <p className="text-lg font-bold text-zinc-950 leading-snug">{value}</p>
                <p className="text-sm text-zinc-500 mt-1">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-3xl bg-stone-50 border border-slate-100"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
        >
          <div>
            <p className="font-bold text-zinc-950 text-lg">Pronto para levar o Slim 3 para casa?</p>
            <p className="text-zinc-500 text-sm mt-1">Disponível na loja oficial Lenovo com frete e garantia.</p>
          </div>
          <a
            href="https://www.lenovo.com/br/pt/p/laptops/ideapad/ideapad-s-series/lenovo-ideapad-slim-3-gen-10-15-inch-amd/len101i0121"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-primary text-white px-7 py-3 rounded-full text-sm font-semibold shadow-[0_4px_14px_0_rgba(41,78,149,0.35)] hover:shadow-[0_6px_20px_0_rgba(41,78,149,0.45)] hover:-translate-y-0.5 transition-all"
          >
            Ver na Loja Lenovo
          </a>
        </motion.div>

      </div>
    </section>
  );
}
