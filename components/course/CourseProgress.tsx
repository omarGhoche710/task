"use client";

import { score } from "@/lib/data";
import { useEffect, useRef } from "react";

const CourseProgress = () => {
  const progress = useRef<HTMLSpanElement | null>(null);
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && progress.current) {
          progress.current.style.width = `${score}%`;
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (container.current) {
      observer.observe(container.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      <div className="bg-[#E5E5E5] h-1 rounded-full overflow-hidden">
        <span
          className="block bg-[#6ABD8A] h-full rounded-full"
          style={{ width: `${score}%` }}
        />
      </div>

      <div
        className="absolute -top-7"
        style={{ left: `${score}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-5 h-5 rounded-full border-[1.5] border-gray-300 bg-white flex-center text-[8px]">
          You
        </div>

        <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-0 h-0 
      border-l-3 border-r-3 border-t-3
      border-l-transparent border-r-transparent border-t-gray-300"
        />
      </div>

      <div
        className="absolute top-3 text-xs font-semibold"
        style={{ left: `${score}%`, transform: "translateX(-50%)" }}
      >
        {score}%
      </div>
    </div>
  );
};

export default CourseProgress;