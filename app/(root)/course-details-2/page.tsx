import Link from "next/link";
import { ChevronRight } from "lucide-react"

export default async function CourseDetails() {
  return (
    <header className="pt-2 pb-4 bg-headerbg">
      <div className="container-fluid flex flex-col gap-2 lg:gap-4">
        <ul className="flex items-center gap-2 text-sm">
          <li className="flex items-center gap-1">
            Home
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </li>
          <li className="flex items-center gap-1">
            Courses
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </li>
          <li>
            <Link href="course-details-2">Course Details</Link>
          </li>
        </ul>

        <h1 className="text-2xl lg:text-4xl font-semibold">Starting SEO as your Home</h1>
      </div>
    </header>
  )
}