
import RevealOnscroll from "../Ui/RevealOnscroll";

export const Contact= () => {
    return (
        <section id="contact" className="min-h-screen flex items-center font-mono justify-center py-20">
            <RevealOnscroll>
            <div className="px-4 w-150">
                <h2 className="max-w-3xl mx-auto text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600 bg-clip-text text-transparent text-center">
                    Get in Touch
                </h2>
                <form action="https://formsubmit.co/wanyonyibrian10@gmail.com" method="POST" className="space-y-6">
                    <div className="relative">
                        <input type="text" 
                        id="name" 
                        name="name" 
                        placeholder="Your Name" 
                        required
                        className="w-full bg-white/10 border border-r-white rounded px-4 py-3 text-white transition focus:outline-none
                        focus:border-blue-500 focus:bg-blue-500/5 
                        " />

                    </div>
                    <div className="relative">
                        <input type="email" 
                        id="email" 
                        name="email" 
                        placeholder="example@gmail.com" 
                        required
                        className="w-full bg-white/10 border border-r-white rounded px-4 py-3 text-white transition focus:outline-none
                        focus:border-blue-500 focus:bg-blue-500/5 
                        " />

                    </div>
                    <div className="relative">
                        <textarea
                        type="message"
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="TypeYour Message"
                        required
                        className="w-full bg-white/10 border border-r-white rounded px-4 py-3 text-white transition focus:outline-none
                        focus:border-blue-500 focus:bg-blue-500/5 
                        " />

                    </div>
                    <button type="submit" 
                    className="w-full bg-gradient-to-r flex justify-center cursor-pointer from-teal-500 to bg-indigo-600 px-6 rounded font-medium
                    transition relative overflow-hidden hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] py-3">
                        {""}
                        Submit{" "}

                    </button>
                </form>
            </div>
            </RevealOnscroll>
            
        </section>
    )
}