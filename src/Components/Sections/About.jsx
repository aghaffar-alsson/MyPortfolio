import RevealOnScroll from '../Sections/RevealOnScroll'
export const About = ()=>{
  const frontEndSkills = ["HTML" , "CSS", "JAVASCRIPT" , "REACT", "TAILWINDCSS"]
  const backEndSkills = ["NODE.JS" , "PHP", "SQL SERVER" , "MYSQL"]
  return(
    <section id="about" className="min-h-screen flex items-center justify-center px-20">
      <RevealOnScroll>
      <div className="mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-blue mb-8 bg-gradient-to-r text-center bg-clip-text 
        text-transparent from-blue-500 to-cyan-400">{" "} About Me</h2>
      </div>
    <div className="rounded-xl b-8 border-white/10 border hover:-translate-y-1 transition-all">
      <p className="text-gray-300 mb-6">
        Developer with expertise in building scalable web applications
        and creating innovate web solutions.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold mb-4">Front End:</h3>
          <div className="flex gap-2">
            {frontEndSkills.map((lng, key) => (
              <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
              hover:bg-500/20 hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200 ">{lng}</span>
            ))}
          </div>

        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold mb-4">Back End:</h3>
          <div className="flex gap-2">
            {backEndSkills.map((lng, key) => (
              <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
              hover:bg-500/20 hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200 ">{lng}</span>
            ))}
          </div>

        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
          <h3 className="text-xl mb-4 font-bold">Education:</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>B.S. in Computer Science</strong> - Cairo University {` 1992 - 96`}</li>
            <li>Relavent Courses: Web Development, Data Structures, Front End & Back End ....</li>
          </ul>
        </div>
      </div>      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
          <h3 className="text-xl mb-4 font-bold">Work Experience:</h3>
          <div className="text-gray-300 space-y-4 ">
            <h4 className="font-semibold">Software Eng. At El Alsson School (2013 till Now)</h4>
            <p>Developed all softwrare systems for Finance Department at the school, This include the following modules:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Ledger</li>
              <li>Fees Collections</li>
              <li>Stock Managements</li>
              <li>Assets</li>
              <li>Payrolls</li>
              <li>Trips & Other Activities Mangement</li>
            </ul>
          </div>
        </div>
      </div>      
    </div>
    </RevealOnScroll>
    </section>
  );
}
