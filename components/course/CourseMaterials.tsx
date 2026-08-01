import { courseMaterials } from "@/lib/data"
import Image from "next/image"

const CourseMaterials = () => {
  const leftMaterials = courseMaterials.slice(0, Math.ceil(courseMaterials.length / 2))
  const rightMaterials = courseMaterials.slice(Math.ceil(courseMaterials.length / 2))

  return (
    <section>
      <h1 className="text-xl lg:text-2xl font-semibold mb-6">Course Materials</h1>
      <div className="flex flex-col lg:flex-row lg:gap-30 px-6 py-4 bg-white"
        style={{ boxShadow: '0 0px 20px rgba(0,0,0,0.08)' }}>
        <ul className="lg:w-1/2">
          {leftMaterials.map((material, index) => (
            <li key={index} className="flex justify-between py-4 border-b border-gray-200 lg:last:border-b-0">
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
            <li key={index} className="flex justify-between py-4 border-b border-gray-200 last:border-b-0">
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