import RevealOnScroll from '../Sections/RevealOnScroll'
export const Projects = () => {
  return (<section id="projects" className="min-h-screen flex items-center justify-center py-20">
    <RevealOnScroll>
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-blue mb-8 bg-gradient-to-r text-center bg-clip-text 
        text-transparent from-blue-500 to-cyan-400">Featured Projects</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap:6">
      {/* <div className="flex items-center justify:center  gap:6"> */}
      <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
      hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200">
        <h3 className="text-xl font:bold mb-2">Students' Fees Collections Project:</h3>
        <p className="text-gray-400 mb-4 ">Record all transaction for fees collections from parents, Apply rules of collections
          and maintaining students info and extraction lot of diffrent reports</p>
        <div>
          {["Visual Studio", "C++", "Microsoft SQL Server", "Crystal Report"].map((lng, key) => (
            <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
              hover:bg-500/20 hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200 ">{lng}</span>))}
        </div>
        <div className="flex justify-between items-center">
          <a href="#" className="text-blue-400 hover:text-blue-500 transition:colors mt-2 px-2">View Project</a>
        </div>
      </div>
      <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
      hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200">
        <h3 className="text-xl font:bold mb-2">Ledger Project:</h3>
        <p className="text-gray-400 mb-4 ">Record all transaction for Leger like RVs, PVs & JVs
          extracting lot of reports like: GL, TB, PL, Cash Flowm BL .....
          Those two projects are linked together.
        </p>
        <div>
          {["Visual Studio", "C++", "Microsoft SQL Server", "Crystal Report"].map((lng, key) => (
            <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
            hover:bg-500/20 hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200 ">{lng}</span>))}
        </div>
        <div className="flex justify-between items-center">
          <a href="#" className="text-blue-400 hover:text-blue-500 transition:colors mt-2 px-2">View Project</a>
        </div>

      </div>
      <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
      hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200">
        <h3 className="text-xl font:bold mb-2">Payroll Project:</h3>
        <p className="text-gray-400 mb-4 ">Recognize monthly payroll for all employees, calculation social insurance & income tax
          extracting lot of payroll reports like: Cost Sheet, Deduction Sheet, Bank Sheet, Net salaries .....
        </p>
        <div>
          {["Visual Studio", "C++", "Microsoft SQL Server", "Crystal Report"].map((lng, key) => (
            <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
            hover:bg-500/20 hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200 ">{lng}</span>))}
        </div>
        <div className="flex justify-between items-center">
          <a href="#" className="text-blue-400 hover:text-blue-500 transition:colors mt-2 px-2">View Project</a>
        </div>

      </div>
      <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
      hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200">
        <h3 className="text-xl font:bold mb-2">Trips & Activities Project:</h3>
        <p className="text-gray-400 mb-4 ">Manage all trips for the students, Link them to their fees collections,
          integrate all trips collections with ledger
        </p>
        <div>
          {["Visual Studio", "C++", "Microsoft SQL Server", "Crystal Report"].map((lng, key) => (
            <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
            hover:bg-500/20 hover:shadow-[0_2px_8px_rgbs(59, 130, 246, 0.2)] transition-all duration-200 ">{lng}</span>))}
        </div>
        <div className="flex justify-between items-center">
          <a href="#" className="text-blue-400 hover:text-blue-500 transition:colors mt-2 px-2">View Project</a>
        </div>
      </div>
    </div>
    </RevealOnScroll>
  </section>)
}