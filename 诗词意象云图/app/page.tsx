"use client";

import { useState } from "react";
import { ImageryCloud } from "@/components/imagery-cloud";
import { DynastySlider } from "@/components/dynasty-slider";

const categories = [
  { name: "自然", color: "rgba(60, 50, 40, 1)" },
  { name: "植物", color: "rgba(85, 65, 45, 1)" },
  { name: "动物", color: "rgba(70, 55, 50, 1)" },
  { name: "人文", color: "rgba(90, 60, 50, 1)" },
  { name: "时间", color: "rgba(55, 50, 55, 1)" },
  { name: "情感", color: "rgba(100, 55, 45, 1)" },
];

export default function Home() {
  const [selectedDynasty, setSelectedDynasty] = useState("all");

  return (
    <main className="h-screen flex flex-col bg-background overflow-hidden">
      {/* 头部 - 紧凑型 */}
      <header className="shrink-0 border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-foreground tracking-widest">
              古诗意象图
            </h1>
            <p className="text-muted-foreground text-xs md:text-sm tracking-wide">
              中国古代诗词常用意象可视化
            </p>
          </div>
          {/* 图例 - 桌面端显示在头部 */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            {categories.map((category) => (
              <div key={category.name} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-xs lg:text-sm text-foreground">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 词云区域 - 占据主要空间 */}
      <section className="flex-1 relative min-h-0">
        {/* 装饰性边框 */}
        <div className="absolute inset-3 md:inset-4 lg:inset-6 border border-border/30 rounded-lg pointer-events-none" />
        
        {/* 角落装饰 */}
        <div className="absolute top-3 left-3 md:top-4 md:left-4 lg:top-6 lg:left-6 w-6 h-6 md:w-8 md:h-8 border-t-2 border-l-2 border-primary/30 rounded-tl-lg" />
        <div className="absolute top-3 right-3 md:top-4 md:right-4 lg:top-6 lg:right-6 w-6 h-6 md:w-8 md:h-8 border-t-2 border-r-2 border-primary/30 rounded-tr-lg" />
        <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 lg:bottom-6 lg:left-6 w-6 h-6 md:w-8 md:h-8 border-b-2 border-l-2 border-primary/30 rounded-bl-lg" />
        <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 lg:bottom-6 lg:right-6 w-6 h-6 md:w-8 md:h-8 border-b-2 border-r-2 border-primary/30 rounded-br-lg" />

        <div className="absolute inset-4 md:inset-6 lg:inset-8">
          <ImageryCloud dynastyId={selectedDynasty} />
        </div>
      </section>

      {/* 底部朝代选择器 - 紧凑型 */}
      <footer className="shrink-0 border-t border-border/30 bg-secondary/30">
        <div className="max-w-5xl mx-auto px-4 py-3 md:py-4">
          <DynastySlider value={selectedDynasty} onChange={setSelectedDynasty} />
        </div>
      </footer>
    </main>
  );
}
