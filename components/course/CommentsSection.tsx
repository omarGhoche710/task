"use client";

import { courseComments } from "@/lib/data"
import Image from "next/image"
import CommentForm from "./CommentForm"
import { useImmer } from "use-immer";

const CommentsSection = ({ device }: { device: string }) => {
  const [comments, setComments] = useImmer(courseComments);

  return (
    <section 
      className={`flex-col gap-4 ${device === 'mobile' ? 'flex lg:hidden' : 'hidden lg:flex'}`}>
      <h1 className="section-heading">Comments</h1>
      <ul className="list-divider">
        {comments.map((comment) => (
          <li key={comment.id}
            className="flex gap-6 py-4">
            <div className="relative w-20 h-20 overflow-hidden rounded-full shrink-0">
              <Image
                src={`/assets/images/users/${comment.image}`}
                alt={comment.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex gap-2 flex-col">
              <h3 className="text-[#6C6C6C] font-semibold">{comment.name}</h3>
              <span className="text-[#908090] mb-2">{comment.date}</span>
              <p className="text-[#A6A1A9]">{comment.comment}</p>
            </div>
          </li>
        ))}
      </ul>

      <CommentForm setComments={setComments} />
    </section>
  )
}

export default CommentsSection