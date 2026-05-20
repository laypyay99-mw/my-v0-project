export default function ContactSection() {
  return (
    <section id="contact" className="py-10 md:py-24 bg-white text-neutral-900 border-t border-purple-100">
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        
        {/* ဘယ်ဘက်ခြမ်း - စာသားနဲ့ Contact Links */}
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[#b638ca] mb-3 md:mb-6">
            Commission & Contact
          </h2>
          <p className="text-neutral-600 text-sm md:text-lg mb-6 md:mb-10 max-w-lg">
            If you want to commission a custom painting, or have any other questions, please fill out this form!
          </p>
          
          <div className="space-y-3 md:space-y-4 border-l-2 border-purple-200 pl-4 md:pl-6">
            <p className="text-xs md:text-sm text-neutral-500 uppercase tracking-wider font-semibold">Or reach me directly:</p>
            
            <a href="mailto:laypyay99@gmail.com" className="flex items-center gap-3 group text-neutral-700 hover:text-[#b638ca] transition">
              <span className="p-2 md:p-2.5 rounded-lg bg-purple-50 border border-purple-100 group-hover:border-purple-300 group-hover:bg-purple-100">✉️</span>
              <span className="text-sm md:text-base">laypyay99@gmail.com</span>
            </a>
            
            <a href="https://facebook.com/yourpagename" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group text-neutral-700 hover:text-[#b638ca] transition">
              <span className="p-2 md:p-2.5 rounded-lg bg-purple-50 border border-purple-100 group-hover:border-purple-300 group-hover:bg-purple-100">🔗</span>
              <span className="text-sm md:text-base">EiPyae's Art on Facebook</span>
            </a>
          </div>
        </div>

        {/* ညာဘက်ခြမ်း - ဖောင် */}
        <div className="bg-purple-50 p-5 md:p-8 rounded-2xl md:rounded-3xl border border-purple-100 shadow-xl shadow-purple-900/5 mt-2 md:mt-0">
          <form className="space-y-4 md:space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-xs md:text-sm font-medium text-purple-900 mb-1.5 md:mb-2">Your Name *</label>
                <input type="text" placeholder="John Doe" className="w-full p-3 md:p-4 rounded-xl bg-white border border-purple-200 focus:border-[#b638ca] focus:ring-2 focus:ring-purple-200 outline-none transition text-sm md:text-base" required />
              </div>
              <div>
                <label className="block text-xs md:text-sm font-medium text-purple-900 mb-1.5 md:mb-2">Your Email *</label>
                <input type="email" placeholder="johndoe@example.com" className="w-full p-3 md:p-4 rounded-xl bg-white border border-purple-200 focus:border-[#b638ca] focus:ring-2 focus:ring-purple-200 outline-none transition text-sm md:text-base" required />
              </div>
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium text-purple-900 mb-1.5 md:mb-2">Message & Details *</label>
              <textarea placeholder="Tell me about the painting you want..." rows={4} className="w-full p-3 md:p-4 rounded-xl bg-white border border-purple-200 focus:border-[#b638ca] focus:ring-2 focus:ring-purple-200 outline-none transition text-sm md:text-base" required></textarea>
            </div>
            
            <button type="submit" className="w-full py-3 md:py-4 px-6 rounded-xl font-bold text-sm md:text-lg text-white bg-gradient-to-r from-[#b638ca] to-pink-500 hover:opacity-90 transition-all hover:scale-[1.02] shadow-lg shadow-purple-500/30">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}