"use client";

// Tarayıcı adası: kapak üzerine gelince hafif kalkma hareketi.
import Image from "next/image";
import { motion } from "framer-motion";

export function BookCover({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      whileHover={{ y: -7, rotate: -0.3 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className="relative aspect-[2/3] shadow-book"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 80vw, 35vw"
        className="bg-white object-contain"
      />
    </motion.div>
  );
}
