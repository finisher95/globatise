import { useState } from "react"

const sampleEvents = [
  { id:1, title:"UK University Fair — Sep 2025", date:"2025-09-20", desc:"Meet reps from top UK universities." },
  { id:2, title:"Scholarship Webinar — Oct 2025", date:"2025-10-05", desc:"Learn how to apply for scholarships." }
]

export default function Events(){
  const [form, setForm] = useState({name:'',email:'',event:''})
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e){
    e.preventDefault()
    // send to Formspree or your webhook
    const endpoint = "https://formspree.io/f/mdkwzlpyD"
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type: 'event_registration' })
    })
    setSubmitted(true)
  }

  return (
    <section className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upcoming Events</h1>
      <ul className="space-y-3 mb-6">
        {sampleEvents.map(ev=>(
          <li key={ev.id} className="p-4 border rounded">
            <h2 className="font-semibold">{ev.title}</h2>
            <p className="text-sm text-gray-500">{ev.date}</p>
            <p className="mt-2">{ev.desc}</p>
            <a className="inline-block mt-2 text-sm text-blue-600" href="/contact">Book a slot</a>
          </li>
        ))}
      </ul>

      <h2 className="text-xl mb-2">Register for an event</h2>
      {submitted ? <div className="p-4 bg-green-50 border rounded">Thanks — we will be in touch.</div> :
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full p-3 border rounded"/>
        <input required placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full p-3 border rounded"/>
        <select required value={form.event} onChange={e=>setForm({...form,event:e.target.value})} className="w-full p-3 border rounded">
          <option value="">Pick an event</option>
          {sampleEvents.map(ev=> <option key={ev.id} value={ev.title}>{ev.title} — {ev.date}</option>)}
        </select>
        <button type="submit" className="px-5 py-2 bg-slate-800 text-white rounded">Register</button>
      </form>}
    </section>
  )
}
