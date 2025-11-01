import RevealOnScroll from '../Sections/RevealOnScroll'
export const Home=()=>{
  return(
    <section id="home" className="min-h-screen flex flex-row items-center justify-center relative">
    <RevealOnScroll>
      <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded bg-clip-text text-transparent leading-right" >
          Hi, I'm Ahmed Abd Elghaffar
        </h1>

        <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">I'm working at software develpment for long years
        I have deep experience at relational database managements
        like SQL server & MySQL
        Developing ERP modules like: Accounts Receivable, Accounts Payable,
        Vendors (Suppliers), Customers, Chart of Account, Ledger,
        HR, Payroll & Stock Control (Inventory)
        Deep experience at Visual Studio .NET specifically C++ & C#
        Also I have some knowledge at Front & Back End web developments</p>
        <div className="flex justify-center items-center space-x-4">
          <a href="#projects" className="bg-blue-500 text-white py-3 px-6 rounded font-medium transution relative overflow-hidden 
          hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]">View Projects</a>
          <a href="#contact" className="border border-blue-500/50 rounded text-500 py-3 px-6 font-medium transition-all duration-200
          hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)] hover:bg-blue-500/100">Contact Me</a>

        </div>

      </div>
    </RevealOnScroll>
    </section>

  );
}