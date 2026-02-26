export default function Pricing() {
    return (
        <section id="pricing" className="flex flex-col items-center gap-10 px-40 py-30">
            <div className="flex flex-col justify-center items-center gap-2">
                <h className="text-5xl font-bold">Simple, Transparent</h>
                <h className="text-5xl font-bold text-cyan-400">Pricing Plans</h>
                <p className="text-slate-300 p-3">Choose the perfect plan for your needs. All plan includes 14 day free trial.</p>
            </div>
            {/* pricing cards */}
            <div className="flex justify-center gap-4 p">
                {/* card container */}
                <div className="bg-slate-900 p-4 w-[360px] h-[560px] rounded-xl border border-slate-700 
hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:border-cyan-400
transition-all duration-300">

                </div>
                <div className="bg-slate-900 p-4 w-[360px] h-[560px] rounded-xl border border-slate-700 
hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:border-cyan-400 
transition-all duration-300">

                </div>
                <div className="bg-slate-900 p-4 w-[360px] h-[560px] rounded-xl border border-slate-700  
hover:scale-105 hover:-translate-y-2  hover:border-cyan-400 
transition-all duration-300">

                </div>
                
            </div>
            <div className="flex">
                <p>Need a custom plan?<a className="text-cyan-400 cursor-pointer hover:underline"> Contact our sales team</a></p>

            </div>

        </section>
    )
}
