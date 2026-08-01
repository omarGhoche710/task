import CommentsSection from "@/components/course/CommentsSection";
import CourseActions from "@/components/course/CourseActions";
import CourseMaterials from "@/components/course/CourseMaterials";
import HeroVideo from "@/components/shared/HeroVideo";


export default function Content() {
  return (
    <section className="flex-2 w-full flex flex-col gap-6 lg:gap-10">
      <HeroVideo />
      <CourseActions  />
      <CourseMaterials />
      <CommentsSection device="large-screen" />
    </section>
  )
}