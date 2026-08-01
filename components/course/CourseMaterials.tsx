import { courseMaterials } from "@/lib/data"
import Image from "next/image"

const CourseMaterials = () => {
  const leftMaterials = courseMaterials.slice(0, Math.ceil(courseMaterials.length / 2))
  const rightMaterials = courseMaterials.slice(Math.ceil(courseMaterials.length / 2))

  return (
    <section>
      <h1 className="section-heading mb-6">Course Materials</h1>
      <div className="flex flex-col lg:flex-row lg:gap-30 rounded-md px-8 py-6"
      style={{ boxShadow: '0 0px 20px rgba(0,0,0,0.08)' }}  >
        <ul className="lg:w-1/2">
          {leftMaterials.map((material, index) => (
            <li key={index} className="row-between">
              <div className="flex gap-3">
                <Image
                  src={`/assets/icons/${material.icon}`}
                  alt={material.label}
                  width={16}
                  height={16}
                />
                {material.label}:
              </div>
              <span>{material.value}</span>

            </li>
          ))}
        </ul>
        <ul className="lg:w-1/2">
          {rightMaterials.map((material, index) => (
            <li key={index} className="row-between">
              <div className="flex gap-3">
                <Image
                  src={`/assets/icons/${material.icon}`}
                  alt={material.label}
                  width={16}
                  height={16}
                />
                {material.label}:
              </div>
              <span>{material.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CourseMaterials