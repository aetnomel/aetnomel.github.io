"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  imageries,
  getFrequencyForDynasty,
  getMaxFrequency,
  type Imagery,
} from "@/lib/imagery-data";

interface ImageryCloudProps {
  dynastyId: string;
}

// 固定位置布局 - 每个意象有固定的相对位置
// y 坐标限制在 8%-88% 范围内，确保在各种屏幕上完整显示
const positions = [
  { x: 50, y: 48 },   // 中心
  { x: 25, y: 28 },   { x: 75, y: 28 },
  { x: 20, y: 52 },   { x: 80, y: 52 },
  { x: 30, y: 72 },   { x: 70, y: 72 },
  { x: 50, y: 22 },   { x: 50, y: 76 },
  { x: 15, y: 38 },   { x: 85, y: 38 },
  { x: 35, y: 18 },   { x: 65, y: 18 },
  { x: 40, y: 62 },   { x: 60, y: 62 },
  { x: 10, y: 58 },   { x: 90, y: 58 },
  { x: 45, y: 33 },   { x: 55, y: 43 },
  { x: 25, y: 82 },   { x: 75, y: 82 },
  { x: 12, y: 23 },   { x: 88, y: 23 },
  { x: 35, y: 43 },   { x: 65, y: 38 },
  { x: 20, y: 68 },   { x: 80, y: 68 },
  { x: 55, y: 12 },   { x: 45, y: 86 },
  { x: 8, y: 48 },    { x: 92, y: 48 },
  { x: 30, y: 33 },   { x: 70, y: 33 },
  { x: 40, y: 78 },   { x: 60, y: 82 },
  { x: 15, y: 13 },   { x: 85, y: 13 },
  { x: 22, y: 43 },   { x: 78, y: 43 },
  { x: 38, y: 53 },   { x: 62, y: 53 },
  { x: 48, y: 68 },   { x: 52, y: 28 },
  { x: 28, y: 58 },   { x: 72, y: 58 },
  { x: 18, y: 78 },   { x: 82, y: 78 },
  { x: 42, y: 40 },   { x: 58, y: 56 },
  { x: 33, y: 26 },   { x: 67, y: 70 },
  { x: 5, y: 33 },    { x: 95, y: 63 },
  { x: 25, y: 48 },   { x: 75, y: 48 },
  { x: 50, y: 58 },   { x: 50, y: 38 },
];

// 根据类别返回颜色
function getCategoryColor(category: string, opacity: number = 1): string {
  const colors: Record<string, string> = {
    自然: `rgba(60, 50, 40, ${opacity})`,      // 深墨色
    植物: `rgba(85, 65, 45, ${opacity})`,      // 棕墨色
    动物: `rgba(70, 55, 50, ${opacity})`,      // 褐墨色
    人文: `rgba(90, 60, 50, ${opacity})`,      // 赭色
    时间: `rgba(55, 50, 55, ${opacity})`,      // 紫墨色
    情感: `rgba(100, 55, 45, ${opacity})`,     // 朱砂色
  };
  return colors[category] || `rgba(50, 45, 40, ${opacity})`;
}

export function ImageryCloud({ dynastyId }: ImageryCloudProps) {
  const [hoveredImagery, setHoveredImagery] = useState<Imagery | null>(null);
  const maxFrequency = useMemo(() => getMaxFrequency(dynastyId), [dynastyId]);

  // 计算每个意象的字号
  const imageryItems = useMemo(() => {
    return imageries.map((imagery, index) => {
      const frequency = getFrequencyForDynasty(imagery, dynastyId);
      const ratio = frequency / maxFrequency;
      // 使用指数函数加大变化幅度，让高频词更突出
      const scaledRatio = Math.pow(ratio, 0.6);
      // 字号范围：10px - 120px（加大范围）
      const fontSize = Math.max(10, Math.min(120, 10 + scaledRatio * 110));
      const position = positions[index % positions.length];
      
      return {
        ...imagery,
        frequency,
        fontSize,
        position,
        opacity: Math.max(0.25, ratio),
      };
    });
  }, [dynastyId, maxFrequency]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-foreground/20 rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-foreground/20 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 border border-foreground/20 rounded-full" />
      </div>

      {/* 词云主体 */}
      <AnimatePresence mode="popLayout">
        {imageryItems.map((item) => (
          <motion.div
            key={item.name}
            className="absolute cursor-pointer select-none"
            style={{
              left: `${item.position.x}%`,
              top: `${item.position.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: item.frequency > 0 ? item.opacity : 0.15,
              scale: 1,
              fontSize: item.fontSize,
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.2,
              transition: { duration: 0.2 },
            }}
            onMouseEnter={() => setHoveredImagery(item)}
            onMouseLeave={() => setHoveredImagery(null)}
          >
            <span
              className="font-serif whitespace-nowrap transition-colors duration-300"
              style={{
                color: getCategoryColor(item.category, item.frequency > 0 ? item.opacity : 0.15),
                fontSize: `${item.fontSize}px`,
                fontWeight: item.fontSize > 70 ? 900 : item.fontSize > 45 ? 700 : item.fontSize > 25 ? 500 : 400,
                textShadow: item.frequency > 0 ? "0 2px 4px rgba(0,0,0,0.05)" : "none",
              }}
            >
              {item.name}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 悬浮提示 */}
      <AnimatePresence>
        {hoveredImagery && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-card/95 backdrop-blur-sm border border-border rounded-lg px-6 py-4 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <span
                className="text-4xl font-serif"
                style={{ color: getCategoryColor(hoveredImagery.category) }}
              >
                {hoveredImagery.name}
              </span>
              <div className="border-l border-border pl-4">
                <div className="text-sm text-muted-foreground mb-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-secondary text-secondary-foreground text-xs mr-2">
                    {hoveredImagery.category}
                  </span>
                  出现 {hoveredImagery.frequency} 次
                </div>
                <div className="text-foreground text-sm">
                  象征：{hoveredImagery.meaning}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
