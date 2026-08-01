"use client";


import { weeks } from "@/constants";
import Image from "next/image";
import { useState } from "react";

const WeekSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      {weeks.map((week) => (
        <section
          key={week.id}
          className="border border-gray-200 bg-white p-5 relative"
        >
          <h3 className="text-lg font-semibold text-gray-900">
            {week.title}
          </h3>

          <div
            onClick={() => setIsExpanded(pre => !pre)}
            className="absolute top-6 right-7 flex items-center justify-center cursor-pointer">
            <Image
              src="/assets/icons/plus.png"
              alt="Plus"
              width={15}
              height={15}
            />
          </div>

          {isExpanded && (
            <>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {week.description}
              </p>

              <ul className="mt-5 divide-y divide-gray-200">
                {week.lessons.map((lesson) => (
                  <li
                    key={lesson.id}
                    className="flex items-center justify-between py-4 last:pb-0"
                  >
                    <div className="flex flex-col">
                      <h4 className="text-sm text-gray-800">
                        {lesson.title}
                      </h4>

                      {(lesson.questions || lesson.duration) && (
                        <div className="mt-1 flex items-center gap-3 text-xs">
                          {lesson.questions && (
                            <span className="font-medium text-[#53BEB9] bg-[#F2FAF8] px-2 py-1">
                              {lesson.questions} QUESTION
                            </span>
                          )}

                          {lesson.duration && (
                            <span className="text-[#EA6B6D] bg-[#FDF2F4] px-2 py-1">
                              {lesson.duration}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {lesson.locked && (
                      <Image
                        src="/assets/images/lock.png"
                        alt="lock"
                        width={15}
                        height={15}
                        className="text-gray-400"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      ))}
    </div>
  );
};

export default WeekSection;