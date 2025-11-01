import { useState } from "react"
import RevealOnScroll from "./RevealOnScroll"
import emailjs from 'emailjs-com'
export const Contact = () =>{
    const [formData, setFormData] = useState({name:"", email:"", message:""})

    // const service_ID = "service_x49ffpv"
    // const template_ID = "template_3tq8pxf"
    // const API_KEY = "typdwM7wzqOgZqDSk"
    const handleSubmit = (e) =>{
    e.preventDefault()
    console.log(import.meta.env.VITE_service_ID)
    emailjs.sendForm(import.meta.env.VITE_service_ID, import.meta.env.VITE_template_ID, e.target, import.meta.env.VITE_API_KEY).then((result)=>{
      alert("Message Sent!")
      setFormData({name:"", email:"", message:""})
    }).catch(()=>{alert("Failed to send message")})


  }
  return<section id="contact" className="min-h-screen flex items-center justify-center py-20">
  <RevealOnScroll>
    <div className="px-4 w-150">
      <h2 className="text-3xl font-blue mb-8 bg-gradient-to-r text-center bg-clip-text 
        text-transparent from-blue-500 to-cyan-400">Get In Touch</h2>    
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="relative">
        <input type="text" id="name" name="name" required placeholder="Write your name" value={formData.name}
        onChange={(e)=> setFormData({...formData, name:e.target.value})}
        className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 my-3  text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 "/>
        
        <input type="email" id="email" name="email" required placeholder="example@gmail.com" value={formData.email}
        onChange={(e)=> setFormData({...formData, email:e.target.value})}
        className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 my-3  text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 "/>

        <textarea type="text" id="message" name="message" rows={5} required placeholder="Your message....."  value={formData.messgae}
        onChange={(e)=> setFormData({...formData, message:e.target.value})}
        className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 my-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 "/>
        <button type="submit" className="w-full bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden 
        hover:translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">Send Message

        </button>
      </div>

    </form>
    </div>
  </RevealOnScroll>
  </section>
}