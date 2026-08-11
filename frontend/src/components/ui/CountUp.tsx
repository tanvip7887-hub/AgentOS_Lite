"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

export default function CountUp({ to, duration = 2, suffix = "" }: { to: number, duration?: number, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const springValue = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });

  const displayValue = useTransform(springValue, (current) => 
    Math.round(current).toLocaleString() + suffix
  );

  useEffect(() => {
    if (isInView) {
      springValue.set(to);
    }
  }, [isInView, springValue, to]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
}
