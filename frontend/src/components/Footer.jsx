import { Twitter, Github, Linkedin, Mail } from "lucide-react";


export default function Footer() {
    return (
        <footer  className="flex  justify-center px-20 py-10 border-t border-slate-700/50 gap-25 ">
            <div className="flex flex-col">
                <div className="flex">
           <img src="/logo.png" alt="Logo" className="w-6 h-6 inline-block mt-4 " />
            <p className="text-white text-2xl p-3">Code<a className="text-cyan-400">Flow</a></p>
            </div>
            <p className="w-70 text-sm">Transform you workflow with AI powered tools and automation.Built for modern teams.</p>
            <ul className="flex gap-6 mt-4 ">
                <li>
                    <Twitter size={20} className=" cursor-pointer  text-slate-400 hover:text-white transition-colors" />

                </li>
                <li>
                    <Github size={20} className="cursor-pointer text-slate-400 hover:text-white transition-colors" />

                </li>
                <li>
                    <Linkedin size={20} className="cursor-pointer text-slate-400 hover:text-white transition-colors" />

                </li>
                <li>
                    <Mail size={20} className="cursor-pointer text-slate-400 hover:text-white transition-colors" />

                </li>
            </ul>
            <div className="flex mt-10">
                    <p className="text-white">© 2026 CodeFlow. All rights reserved.</p>
                </div>
            </div>

            <div className="flex gap-30 ml-auto">
                <div className="flex flex-col gap-2">
                <a href="#" className="text-white font-bold text-lg">Product</a>
                <p className="text-slate-700">Features</p>
                <p className="text-slate-700">Pricing</p>
                <p className="text-slate-700">Security</p>
                <p className="text-slate-700">Roadmap</p>
                <p className="text-slate-700">Changelog</p>
                
                </div>

                 <div className="flex flex-col gap-2">
                <a href="#" className="text-white font-bold text-lg">Company</a>
                <p className="text-slate-700">About</p>
                <p className="text-slate-700">Blog</p>
                <p className="text-slate-700">Careers</p>
                <p className="text-slate-700">Press</p>
                <p className="text-slate-700">Partners</p>
                
                </div>
                  <div className="flex flex-col gap-2">
                <a href="#" className="text-white font-bold text-lg">Resources</a>
                <p className="text-slate-700">Documentation</p>
                <p className="text-slate-700">Help Center</p>
                <p className="text-slate-700">Community</p>
                <p className="text-slate-700">API Reference</p>
                <p className="text-slate-700">Status</p>
                
                </div>
                  <div className="flex flex-col gap-2 ">
                <a href="#" className="text-white font-bold text-lg">Legal</a>
                <p className="text-slate-700">Privacy Policy</p>
                <p className="text-slate-700">Terms of Service</p>
                <p className="text-slate-700">Cookie Policy</p>
                <p className="text-slate-700">Licences</p>
                <p className="text-slate-700">Compliance</p>
                
                </div>
                

                
            </div>
            

            
    

        </footer>
      
    )
}
