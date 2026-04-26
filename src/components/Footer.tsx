import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border-primary">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-text-secondary">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-brand rounded flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-sm rotate-45" />
          </div>
          <span className="font-bold text-text-primary tracking-tight">Duwy</span>
        </div>
        
        <p className="font-medium">© 2026 Duwy Design Studio. All rights reserved.</p>
        
        <div className="flex gap-8 font-medium">
          <a href="#" className="hover:text-text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-text-primary transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
