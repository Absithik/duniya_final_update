import { Plus } from "lucide-react";

export function FAQContent({ faq, isOpen, onToggle }: { faq: any, isOpen: boolean, onToggle: () => void }) {
  return (
    <button 
      onClick={onToggle}
      className="w-full p-12 md:p-16 flex items-center justify-between text-left hover:bg-black/[0.01] transition-colors"
    >
      <h3 className="font-display text-3xl uppercase max-w-md">{faq.q}</h3>
      <div className={`w-10 h-10 rounded-full border border-black/10 flex items-center justify-center transition-all ${isOpen ? 'rotate-45 bg-black text-white' : ''}`}>
        <Plus size={20} />
      </div>
    </button>
  );
}
