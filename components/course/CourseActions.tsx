"use client";

import { useRouter } from "next/navigation";
import { courseActions } from "@/constants";
import { useState } from "react";
import HelpDialog from "../dialogs/HelpDialog";
import AchievementDialog from "../dialogs/AchievementDialog";

const CourseActions = () => {
  const router = useRouter();
  const [openHelp, setOpenHelp] = useState(false);
  const [openAchievements, setOpenAchievements] = useState(false);

  const handleAction = (action: any) => {
    if (action.type === "navigate") {
      router.push(action.path);
    }

    if (action.type === "popup") {
      if (action.popup === "help") {
        setOpenHelp(true);
      }

      if (action.popup === "achievements") {
        setOpenAchievements(true);
      }
    }
  };

  return (
    <>
      <ul className="flex gap-4">
        {courseActions.map((action) => (
          <li
            key={action.id}
            onClick={() => handleAction(action)}
            className="relative group border border-[#EAEAEA] rounded-[50%] w-10 h-10 flex-center hover:bg-[#6D7174] hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <action.icon className="h-5 w-5 cursor-pointer" />

            <span className="
        absolute left-8 top-0 -translate-y-1/2
        hidden group-hover:block
        rounded bg-black px-2 py-1
        text-xs text-white z-10
      ">
              {action.title}
            </span>
          </li>
        ))}
      </ul>
      <HelpDialog state={openHelp} setState={setOpenHelp} />
      <AchievementDialog state={openAchievements} setState={setOpenAchievements} />
    </>
  );
};

export default CourseActions;   