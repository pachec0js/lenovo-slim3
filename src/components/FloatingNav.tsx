import { motion } from 'framer-motion';
import { Laptop, ShoppingCart, List } from '@phosphor-icons/react';

export default function FloatingNav() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] liquid-glass rounded-full px-6 py-4 flex items-center justify-between shadow-2xl"
    >
      <div className="flex items-center gap-3">
        <Laptop weight="duotone" size={24} className="text-primary" />
        <span className="font-semibold tracking-tight text-sm text-zinc-950">IdeaPad Slim 3</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
        <a href="#overview" className="hover:text-zinc-950 transition-colors">Visão Geral</a>
        <a href="#specs" className="hover:text-zinc-950 transition-colors">Especificações</a>
        <a href="#features" className="hover:text-zinc-950 transition-colors">Características</a>
      </div>

      <div className="flex items-center gap-4">
        <motion.a
          href="https://www.lenovo.com/br/pt/p/laptops/ideapad/ideapad-s-series/lenovo-ideapad-slim-3-gen-10-15-inch-amd/len101i0121"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="hidden md:flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full text-sm font-medium shadow-[0_4px_14px_0_rgba(41,78,149,0.39)]"
        >
          <ShoppingCart weight="bold" size={16} />
          <span>Comprar Agora</span>
        </motion.a>
        <button className="md:hidden text-zinc-950">
          <List size={24} />
        </button>
      </div>
    </motion.nav>
  );
}
