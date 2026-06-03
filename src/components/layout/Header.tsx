import { useState } from 'react';
import { Menu, X, Code2, Globe, Phone, ArrowUpLeft } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'خانه', href: '#home' },
    { name: 'خدمات', href: '#services' },
    { name: 'نمونه کارها', href: '#portfolio' },
    { name: 'تیم ما', href: '#team' },
    { name: 'تماس', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-blue-100/80 shadow-sm shadow-blue-100/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3" aria-label="مشهد سئو">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Code2 className="h-5 w-5 text-white" />
            </div>
            <div className="flex items-center gap-1">
              <span className="font-bold text-xl text-slate-800">مشهد</span>
              <span className="font-bold text-xl text-gradient-gold">سئو</span>
              <Globe className="h-4 w-4 text-blue-600" />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/50 p-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm text-slate-600 hover:text-blue-700 hover:bg-white rounded-xl font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:09330777200"
              className="px-3 py-2 text-blue-700 font-bold flex items-center gap-2"
              dir="ltr"
            >
              <Phone className="h-4 w-4 text-blue-600" />
              ۰۹۳۳۰۷۷۷۲۰۰
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors inline-flex items-center gap-2 shadow-lg shadow-blue-500/25"
            >
              مشاوره رایگان
              <ArrowUpLeft className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-700"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="باز کردن منو"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-blue-100">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-700 hover:text-blue-700 font-medium transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors text-center mt-2"
                onClick={() => setIsOpen(false)}
              >
                مشاوره رایگان
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
