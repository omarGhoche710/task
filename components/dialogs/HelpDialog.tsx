
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react";

type HelpDialogProps = {
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
};

const HelpDialog = ({ state, setState }: HelpDialogProps) => {
  const [input, setInput] = useState("");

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
        <DialogHeader>
          <DialogTitle className="text-center font-bold">Ask a question</DialogTitle>
          <DialogDescription>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question here..." />
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default HelpDialog