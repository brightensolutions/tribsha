"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";

export function TextGenerateEffect({ words, className }: { words: string; className?: string }) {
  const [scope, animate] = useAnimate();
  useEffect(() => { animate("span", { opacity: 1, filter: "blur(0px)" }, { duration: 0.9, delay: stagger(0.12) }); }, [animate]);
  return (
    <span className={className} aria-label={words}>
      <motion.span ref={scope} aria-hidden="true">
        {words.split(" ").map((w, i) => <motion.span key={w + i} className="opacity-0" style={{ filter: "blur(10px)" }}>{w}{" "}</motion.span>)}
      </motion.span>
    </span>
  );
}
