import { Plus, X } from "lucide-react";
import Image from "next/image";

export function ServiceContent({ service, isOpen, onToggle }: { service: any, isOpen: boolean, onToggle: () => void }) {
  return (
    <button 
      onClick={onToggle}
      className="w-full flex items-center justify-between p-10 text-left group"
    >
      <div className="flex items-center gap-8">
        <span className="font-display text-xl text-black/40">{service.id}</span>
        <h3 className="font-display text-5xl uppercase tracking-tight group-hover:text-accent transition-colors">
          {service.title}
        </h3>
        <div className="hidden md:block bg-black/5 px-6 py-2 rounded-full text-sm font-bold ml-4">
          {service.pill}
        </div>
      </div>
      
      <div className="relative">
        {/* 3D-like Image Preview (visible when closed) */}
        {!isOpen && service.img && (
          <div className="absolute right-20 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
            <img src={service.img} alt="" className="w-full h-full object-contain drop-shadow-xl" />
          </div>
        )}
        
        <div className={`w-12 h-12 rounded-full border border-black/10 flex items-center justify-center transition-all duration-500 ${isOpen ? 'rotate-45 bg-black text-white' : 'hover:border-accent hover:text-accent'}`}>
          {isOpen ? <X size={20} /> : <Plus size={20} />}
        </div>
      </div>
    </button>
  );
}
