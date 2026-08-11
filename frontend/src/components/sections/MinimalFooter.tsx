import Logo from "../ui/Logo";

export default function MinimalFooter() {
  return (
    <footer className="bg-white pt-12 pb-8 border-t border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 pr-8">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="w-7 h-7 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
              <span className="font-bold text-[20px] text-brand-navy tracking-tight">AgentOS <span className="font-medium text-gray-500">Lite</span></span>
            </div>
            <p className="text-gray-500 text-[16px] leading-relaxed mb-6 font-medium">
              An intelligent workspace for research, learning, and discovery.
            </p>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-bold text-gray-900 mb-5 text-[15px]">Product</h4>
            <ul className="space-y-4">
              {["Features", "Research", "Agents", "Documents", "Quizzes"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[15px] font-medium text-gray-500 hover:text-brand-purple transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-5 text-[15px]">Resources</h4>
            <ul className="space-y-4">
              {["Documentation", "Architecture", "GitHub", "Blog"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[15px] font-medium text-gray-500 hover:text-brand-purple transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-5 text-[15px]">Company</h4>
            <ul className="space-y-4">
              {["About", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[15px] font-medium text-gray-500 hover:text-brand-purple transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[14px] font-medium text-gray-400">
            © {new Date().getFullYear()} AgentOS Lite.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[14px] font-medium text-gray-400 hover:text-gray-900 transition-colors">Privacy Policy</a>
            <a href="#" className="text-[14px] font-medium text-gray-400 hover:text-gray-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

