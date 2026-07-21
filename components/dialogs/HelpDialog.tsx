
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useRouter } from "next/navigation"

type HelpDialogProps = {
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
};

const HelpDialog = ({ state, setState }: HelpDialogProps ) => {
  const router = useRouter();

  return (
    <Dialog open={state} onOpenChange={setState}>
      <DialogContent >
        <DialogHeader>
          <DialogTitle>Help</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your account
            and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default HelpDialog