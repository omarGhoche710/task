import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react";
import { Updater } from "use-immer";
import { courseComments } from "@/lib/data";
import { useState } from "react";
import { formattedDate } from "@/lib/utils";

type Comment = (typeof courseComments)[number];

type CommentFormProps = {
  setComments: Updater<Comment[]>;
};

const CommentForm = ({ setComments }: CommentFormProps) => {
  const [comment, setComment] = useState("");

  const handleSubmit = () => {

    setComments((draft) => {
      draft.unshift({
        id: Date.now(),
        name: "Omar",
        image: "user.avif",
        date: formattedDate,
        comment: comment,
      });
    })
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      className="flex flex-col gap-6"
      >
      <Textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            handleSubmit()
          }
        }}
        className="h-40 p-4 placeholder:text-[#9A9A9A] placeholder:text-lg text-lg! border-none" 
        style={{ boxShadow: '0 0px 20px rgba(0,0,0,0.08)' }}
        placeholder="Write a comment" />
      <Button
        type="submit"
        className="w-fit px-8 py-6 rounded-sm bg-[#41B69D] text-md cursor-pointer hover:bg-[#369b86] transition-colors duration-300">
        Submit Review
        <ArrowRight strokeWidth={3} />
      </Button>
    </form>
  )
}

export default CommentForm