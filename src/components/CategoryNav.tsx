/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import * as Lucide from "lucide-react";
import { Category } from "../types";

interface CategoryNavProps {
  categories: Category[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
}

// Map of icon names to Lucide icons
const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (Lucide as any)[name];
  if (!Icon) return <Lucide.Coffee className={className} />;
  return <Icon className={className} />;
};

export default function CategoryNav({
  categories,
  activeCategoryId,
  onSelectCategory,
}: CategoryNavProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      // Run once initially with delay to ensure rendering is complete
      const timer = setTimeout(checkScroll, 300);
      // Handle window resizing
      window.addEventListener("resize", checkScroll);

      return () => {
        container.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
        clearTimeout(timer);
      };
    }
  }, [categories]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 240;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="sticky top-0 z-30 w-full border-b border-white/5 bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="mx-auto max-w-4xl relative px-2 flex items-center">
        {/* Left sliding button */}
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 z-40 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/80 text-gastro-accent shadow-lg transition-all duration-200 hover:scale-110 hover:bg-zinc-900 active:scale-95"
            aria-label="Deslizar a la izquierda"
          >
            <Lucide.ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {/* Categories container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex-1 flex overflow-x-auto py-4 px-4 gap-3 scrollbar-none scroll-smooth justify-start select-none"
        >
          {categories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                id={`cat-btn-${category.id}`}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer select-none ${
                  isActive
                    ? "bg-gastro-accent text-black shadow-[0_0_20px_rgba(217,119,54,0.3)] border border-gastro-accent"
                    : "bg-[#141414] text-white/60 hover:text-white border border-white/5 hover:bg-zinc-900"
                }`}
              >
                <IconComponent
                  name={category.iconName}
                  className={`h-4 w-4 ${isActive ? "text-black" : "text-gastro-accent"}`}
                />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right sliding button */}
        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 z-40 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/80 text-gastro-accent shadow-lg transition-all duration-200 hover:scale-110 hover:bg-zinc-900 active:scale-95"
            aria-label="Deslizar a la derecha"
          >
            <Lucide.ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </nav>
  );
}
