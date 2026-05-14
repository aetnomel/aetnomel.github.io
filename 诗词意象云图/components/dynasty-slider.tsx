"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { dynasties } from "@/lib/imagery-data";

interface DynastySliderProps {
  value: string;
  onChange: (dynastyId: string) => void;
}

export function DynastySlider({ value, onChange }: DynastySliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const currentIndex = dynasties.findIndex((d) => d.id === value);
  const currentDynasty = dynasties[currentIndex];

  // 处理滚轮事件
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const direction = e.deltaY > 0 ? 1 : -1;
      const newIndex = Math.max(0, Math.min(dynasties.length - 1, currentIndex + direction));
      if (newIndex !== currentIndex) {
        onChange(dynasties[newIndex].id);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [currentIndex, onChange]);

  // 处理触摸滑动
  const touchStartY = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaY = touchStartY.current - e.touches[0].clientY;
    if (Math.abs(deltaY) > 30) {
      const direction = deltaY > 0 ? 1 : -1;
      const newIndex = Math.max(0, Math.min(dynasties.length - 1, currentIndex + direction));
      if (newIndex !== currentIndex) {
        onChange(dynasties[newIndex].id);
        touchStartY.current = e.touches[0].clientY;
      }
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      className="flex items-center gap-4 md:gap-6 select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 当前朝代显示 */}
      <motion.div
        key={currentDynasty.id}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="shrink-0 text-center min-w-[80px] md:min-w-[100px]"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-foreground tracking-wider">
          {currentDynasty.name}
        </h2>
        {currentDynasty.period && (
          <p className="text-xs text-muted-foreground">{currentDynasty.period}</p>
        )}
      </motion.div>

      {/* 朝代标签 */}
      <div className="flex flex-wrap justify-center gap-1.5 md:gap-2">
        {dynasties.map((dynasty) => (
          <motion.button
            key={dynasty.id}
            onClick={() => onChange(dynasty.id)}
            className={`px-2 md:px-3 py-1 md:py-1.5 rounded-md text-xs md:text-sm font-medium transition-colors ${
              dynasty.id === value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {dynasty.name}
          </motion.button>
        ))}
      </div>

      {/* 滑动提示 - 仅桌面显示 */}
      <p className="hidden lg:block text-xs text-muted-foreground shrink-0">
        滚轮切换
      </p>
    </div>
  );
}
