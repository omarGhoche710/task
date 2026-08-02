
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Image from "next/image";
import { achievementMessages } from "@/lib/data";
import { score } from "@/lib/data";

type HelpDialogProps = {
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
};

const AchievementDialog = ({ state, setState }: HelpDialogProps) => {
  const achievement = achievementMessages.find(
    (item) => score >= item.minScore
  );

  return (
    <Dialog open={state} onOpenChange={setState}>
      <DialogContent
        className="
          w-[calc(100%-1rem)]
          max-w-sm
          rounded-xl
          sm:max-w-lg
        "
      >
        <DialogHeader className="gap-4">
          <DialogTitle className="text-center font-bold">Leaderboard</DialogTitle>
          <>
            <div className="flex gap-4 bg-[#F5F9FA] p-4">
              <div className="text-right">
                {achievement?.message}
              </div>
              <div className="flex-center">
                <Image
                  src={`/assets/icons/${achievement?.icon}`}
                  alt={achievement?.label || "Achievement Icon"}
                  width={60}
                  height={60}
                />
              </div>
            </div>
          </>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default AchievementDialog
