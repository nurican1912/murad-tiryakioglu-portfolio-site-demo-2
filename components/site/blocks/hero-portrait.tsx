"use client";

// Tarayıcı adası: portrenin açılışta kayarak gelmesi.
// Sadece bu kutu tarayıcıda çalışır; içindeki metinler sunucudan hazır gelir.
import Image from "next/image";
import { motion } from "framer-motion";

export function HeroPortrait({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 26 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.85 }}
      className="relative col-span-10 col-start-3 h-[300px] overflow-hidden bg-sand sm:col-span-6 sm:col-start-7 sm:h-[430px] lg:absolute lg:right-0 lg:top-14 lg:h-[620px] lg:w-[36%]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 80vw, 36vw"
        className="object-cover grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      <span className="absolute bottom-5 left-5 right-5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/85">
        {caption}
      </span>
    </motion.div>
  );
}
