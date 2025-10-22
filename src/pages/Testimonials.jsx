import { useState, useEffect } from "react"

const testimonials = [
  { id:1, name:"Asha K", text:"Got my admission to UBC — excellent guidance!", role:"MSc Student" },
  { id:2, name:"Ravi P", text:"Counselling helped me find scholarships.", role:"BSc Student" },
  { id:3, name:"Mei L", text:"Smooth visa support throughout.", role:"MBA Student" },
]

export default function Testimonials({auto=true, interval=5000}){
  const [index, setIndex] = useState(0)

  useEffect(()=>{
    if(!auto) return
    const t = setInterval(()=> setIndex(i => (i+1) % testimonials.length), interval)
    return ()=> clearInterval(t)
  },[auto, interval])

  const prev = ()=> setIndex(i => (i-1 + testimonials.length)%testimonials.length)
  const next = ()=> setIndex(i => (i+1) % testimonials.length)

  return (
    <section className="max-w-3xl mx-auto">
      <div className="p-6 bg-white rounded shadow flex flex-col items-center">
        <p className="text-lg italic">&ldquo;{testimonials[index].text}&rdquo;</p>
        <p className="mt-3 font-semibold">{testimonials[index].name} <span className="text-sm text-gray-500">— {testimonials[index].role}</span></p>

        <div className="mt-4 flex gap-2">
          <button onClick={prev} aria-label="Previous testimonial" className="px-3 py-1 border rounded">Prev</button>
          <button onClick={next} aria-label="Next testimonial" className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
    </section>
  )
}
