import CourseActions from "@/components/course/CourseActions";
import HeroVideo from "@/components/shared/HeroVideo";


export default function Content() {
  return (
    <section className="flex-2 w-full flex flex-col gap-6 lg:gap-10">
      <HeroVideo />
      <CourseActions  />
    </section>
  )
}