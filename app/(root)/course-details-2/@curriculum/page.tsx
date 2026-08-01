import CommentsSection from "@/components/course/CommentsSection";
import CourseProgress from "@/components/course/CourseProgress";
import WeekSection from "@/components/course/WeekSection";

export default function Curriculum() {
  return (
    <section className="flex-1 w-full flex flex-col gap-6 lg:gap-10">
      <h1 className="text-md lg:text-xl font-semibold">Topics for This Course</h1>
      <CourseProgress />
      <WeekSection />
      <CommentsSection device='mobile'/>
    </section>
  )
}