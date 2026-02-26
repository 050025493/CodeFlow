export default function Features() {
    return (
        <section id="features"className="flex flex-col  justify-between px-40 gap-30 ">
            <div className="flex flex-col items-center gap-3">
            <h className="text-5xl font-bold ">Your Complete Developement</h>
            <h className="text-5xl font-bold text-cyan-400">Workflow</h>
            </div>
            <div className="flex flex-col gap-30">
                {/* feature cards */}
                <div className="flex justify-center gap-40">
                    {/*image*/}
                    <div className="bg-slate-800 p-4 w-100 h-40 rounded-xl border border-slate-700 flex justify-center items-center  hover:-translate-y-2 transition-transform duration-300">
                        <div className="bg-black w-full h-full rounded-lg ">

                        </div>


                    </div>
                    {/*content*/}
                    <div className="flex flex-col gap-4 justify-center">
                        <h className="text-3xl font-bold">AI Code Completion</h>
                        <p className="w-100">Intelligent code suggestions powered by advanced AI that learns from your coding patterns. Get real-time assistance with syntax, logic, and best practices.</p>

                    </div>
                </div>
                <div className="flex justify-center gap-40">
                    {/*image*/}
                   
                    {/*content*/}
                    <div className="flex flex-col gap-4 justify-center">
                        <h className="text-3xl font-bold">Automated Testing</h>
                        <p className="w-100">Intelligent code suggestions powered by advanced AI that learns from your coding patterns. Get real-time assistance with syntax, logic, and best practices.</p>

                    </div>
                     <div className="bg-slate-800 p-4 w-100 h-40 rounded-xl border border-slate-700 flex justify-center items-center  hover:-translate-y-2 transition-transform duration-300">
                        <div className="bg-black w-full h-full rounded-lg ">

                        </div>


                    </div>
                </div>
                <div className="flex justify-center gap-40">
                    {/*image*/}
                    <div className="bg-slate-800 p-4 w-100 h-40 rounded-xl border border-slate-700 flex justify-center items-center  hover:-translate-y-2 transition-transform duration-300">
                        <div className="bg-black w-full h-full rounded-lg ">

                        </div>


                    </div>
                    {/*content*/}
                    <div className="flex flex-col gap-4 justify-center">
                        <h className="text-3xl font-bold">AI Code Completion</h>
                        <p className="w-100">Intelligent code suggestions powered by advanced AI that learns from your coding patterns. Get real-time assistance with syntax, logic, and best practices.</p>

                    </div>
                </div>
            </div>
        </section>
    )
}
