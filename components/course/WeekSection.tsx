
import { weeks } from "@/constants";
import WeekCard from "./WeekCard";

const WeekSection = () => {
  return (
    <div className="flex flex-col gap-8">
      {weeks.map((week) => (
        <WeekCard key={week.id} week={week} />
      ))}
    </div>
  );
};

export default WeekSection;