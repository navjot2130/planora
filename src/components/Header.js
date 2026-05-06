import React from 'react';
import { Bell, Settings, Bot } from 'lucide-react';

export default function Header({ title, subtitle }) {
  return (
    <header className="fixed top-0 right-0 left-64 z-40 bg-white/80 backdrop-blur-md flex justify-between items-center px-8 py-4 shadow-sm border-b border-slate-100">
      <div className="flex items-center gap-4">
        {title === 'AI Chat Assistant' ? (
          <div className="flex items-center gap-4">
            <Bot className="text-primary" size={24} />
            <h2 className="font-headline font-bold text-lg tracking-tight text-on-surface">{title}</h2>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <h2 className="font-headline font-bold text-xl tracking-tight text-on-surface">{title}</h2>
            {subtitle && (
              <>
                <div className="h-4 w-px bg-outline-variant/30"></div>
                <span className="text-on-surface-variant font-medium text-sm">{subtitle}</span>
              </>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-slate-100 transition-colors relative">
          <Bell className="text-slate-500" size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 rounded-full hover:bg-slate-100 transition-colors">
          <Settings className="text-slate-500" size={20} />
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden ml-2 ring-2 ring-primary/10">
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8rS9uyS2UFVtfuA45w3H1lwbH3eANT-5CJ3OOBFdvogC0FS0BprKGqdbrXJAVFNkQV8ulc2KiG0PAAExPHPu1aSqrfSz3GUOAiyxX5Wvr-VZD4J982csP-MnDs9eiHT6RbmLYTwf594UpJUOQ4PECIDmjhQr2MA8YNvnn60TXcGhB1dT6mY_BboL3Z7vWJKMrrnM1PNXmaSqJa4mkRNoa8Ez_yQeH4gNc0slq0mjSLej2py3sEz2p9E8j0GYC0wnbYt2-l6eCfIU3" 
          />
        </div>
      </div>
    </header>
  );
}
