export default function Testimonials() {
    return (
        <section id="testimonials" className="flex   gap-30 px-40 py-20">
            {/* left content */}
            <div className="flex flex-col  gap-4">
                <h className="text-5xl font-bold w-120">What developers are saying about us.</h>
                <p className="text-slate-300 w-140">Everything you need to build, test and deploy applications with AI-powered developement tools.</p>
            </div>


            {/* testimonial cards */}
            <div className="flex flex-col gap-10">
                <div className="bg-slate-900/50 p-4 w-110 h-45 rounded-xl border border-slate-700 hover:translate-y-[-4px] transition-transform duration-300 ">

                </div>
                <div className="bg-slate-900/50 p-4 w-110 h-45 rounded-xl border border-slate-700 hover:translate-y-[-4px] transition-transform duration-300 ">

                </div>
                <div className="bg-slate-900/50 p-4 w-110 h-45 rounded-xl border border-slate-700 hover:translate-y-[-4px] transition-transform duration-300 ">

                </div>

            </div>


        </section>
    )
}
