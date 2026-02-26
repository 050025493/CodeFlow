export default function Hero() {
  return (
    <section id="hero" className="flex items-center justify-between px-40 py-40 ">

      {/* LEFT — Content */}
      <div className="flex flex-col gap-6 max-w-xl">

        {/* stylish bar */}
        <nav className="flex mb-4">
          <div className="w-50 h-8 text-xs bg-slate-900/50 border border-slate-700 rounded-full backdrop-blur-sm text-slate-300 flex items-center justify-center font-bold hover:-translate-y-0.5 transition-transform duration-300">
            Introducing CodeFlow AI
          </div>
        </nav>

        {/* hero text */}
        <div className="flex flex-col gap-4">
          <span className="text-5xl font-bold">Code Faster</span>
          <span className="text-5xl font-bold text-cyan-400">Build Better</span>
          <span className="text-5xl font-bold text-slate-200">with CodeFlow AI</span>
        </div>

        <p className="text-lg text-gray-500">
          Accelerate your development workflow with intelligent code completion,
          automated testing, and smart debugging. Ship production-ready code 10x faster.
        </p>

        {/* call to action buttons */}
        <div className="flex gap-6 mt-3 ">
           
            <button className="bg-gradient-to-t from-cyan-500 to-blue-500 p-3 w-40 rounded cursor-pointer  ">Start Coding Free</button>
            
             
                <button className=" bg-slate-900/50 border border-slate-700 rounded backdrop-blur-sm p-3 w-40 cursor-pointer hover:bg-gradient-to-t from-cyan-500 to-blue-500 transition-transform duration-300   ">Watch Demo</button>
            
        </div>

      </div>

      {/* RIGHT — Image */}
     <div className="flex justify-center p-4">
  {/* Outer laptop body */}
  <div className="flex justify-center items-center bg-slate-900/50 border border-slate-700 rounded-xl backdrop-blur-sm h-[400px] w-[560px]">

    {/* Screen */}
    <div className="bg-slate-800 border border-slate-700 rounded-lg backdrop-blur-sm p-4 h-[360px] w-[520px] flex flex-col">

      {/* Top bar */}
      <div className="bg-slate-700 h-10 w-full rounded-md flex items-center gap-2 px-3">

        {/* Mac circles */}
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>

      </div>

      {/* Screen content */}
      <div className="flex-1 mt-3 bg-slate-600 rounded"></div>

    </div>
  </div>
</div>

    </section>
  );
}