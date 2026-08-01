"use client";

import Image from "next/image";
import { useState } from "react";

const WeekCard = ({ week }: { week: Week }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      key={week.id}
      className="border border-gray-200 bg-white p-5 relative"
    >
      <h3 className="text-lg font-semibold text-gray-900">
        {week.title}
      </h3>

      <button
        type="button"
        onClick={() => setIsExpanded((pre) => !pre)}
        className="absolute top-6 right-7 flex h-6 w-6 items-center justify-center cursor-pointer"
        aria-expanded={isExpanded}
        aria-label={isExpanded ? 'Collapse week details' : 'Expand week details'}
      >
        <span
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-700 rounded transition-opacity duration-200 ${
            isExpanded ? 'opacity-0' : 'opacity-100'
          } h-0.5 w-4`}
        />
        <span
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-700 rounded transform origin-center transition-all duration-300 ${
            isExpanded ? 'rotate-180 h-0.5 w-4' : 'rotate-0 h-4 w-0.5'
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-[max-height,opacity,margin] duration-300 ease-in-out ${
          isExpanded ? 'max-h-[1000px] opacity-100 mt-1' : 'max-h-0 opacity-0 mt-0'
        }`}
        aria-hidden={!isExpanded}
      >
        <p className="muted-text">
          {week.description}
        </p>

        <ul className="mt-5 list-divider">
          {week.lessons.map((lesson) => (
            <li key={lesson.id} className="row-between">
              <div className="flex flex-col">
                <h4 className="text-sm text-gray-800">{lesson.title}</h4>

                {(lesson.questions || lesson.duration) && (
                  <div className="mt-1 flex items-center gap-3 text-xs">
                    {lesson.questions && (
                      <span className="badge-answer">
                        {lesson.questions} QUESTION
                      </span>
                    )}

                    {lesson.duration && (
                      <span className="badge-duration">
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
      </div>
    </section>
  )
}

export default WeekCard