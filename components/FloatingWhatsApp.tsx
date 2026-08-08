'use client';

import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  const whatsappUrl = 'https://wa.me/2347066538818?text=Hello%20M87%20Intelligence%2C%20I%20would%20like%20to%20inquire%20about%20your%20AI%20%26%20Robotics%20Education%20Programme.';

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-space-black border border-emerald-500/20 hover:border-emerald-500/60 flex items-center justify-center transition-all duration-300 group shadow-lg shadow-emerald-500/5 hover:shadow-emerald-500/20 cursor-pointer"
      >
        {/* Pulsing Outer Rings */}
        <span className="absolute inset-0 rounded-full border border-emerald-500/30 animate-ping opacity-75 pointer-events-none" />
        <span className="absolute inset-0 rounded-full bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
        
        {/* WhatsApp Brand SVG */}
        <svg 
          viewBox="0 0 24 24" 
          className="w-7 h-7 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.426-.003 9.885-4.417 9.887-9.83.001-2.622-1.018-5.086-2.87-6.938C16.42 1.988 13.96 1.02 11.336 1.02c-5.43 0-9.89 4.417-9.893 9.833-.001 1.512.42 2.99 1.22 4.31l-.988 3.613 3.734-.969c1.33.727 2.784 1.107 4.198 1.108zm11.215-7.649c-.372-.186-2.202-1.087-2.543-1.211-.341-.124-.59-.186-.838.186-.248.372-.96 1.211-1.177 1.459-.217.248-.434.279-.806.093-.372-.186-1.572-.579-2.994-1.848-1.106-.988-1.854-2.207-2.07-2.58-.217-.372-.023-.573.163-.758.167-.166.372-.434.558-.651.186-.217.248-.372.372-.62.124-.248.062-.465-.031-.651-.093-.186-.838-2.017-1.148-2.762-.303-.727-.61-.628-.838-.64-.217-.01-.465-.013-.713-.013-.248 0-.651.093-1.023.496-.372.403-1.426 1.395-1.426 3.41 0 2.015 1.457 3.968 1.663 4.247.207.279 2.87 4.383 6.953 6.143.971.418 1.73.668 2.322.856.977.31 1.867.266 2.571.16.784-.117 2.42-.988 2.761-1.942.341-.954.341-1.767.24-1.942-.1-.175-.37-.279-.742-.465z" />
        </svg>
      </motion.a>
    </div>
  );
}
