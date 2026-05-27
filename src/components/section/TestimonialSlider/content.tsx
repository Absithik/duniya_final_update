import Image from "next/image";

export function TestimonialSliderContent({ item }: { item: any }) {
  return (
    <>
      <div className="flex gap-1 mb-8">
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} className="text-accent text-xl">★</span>
        ))}
      </div>
      <p className="font-display text-4xl md:text-5xl uppercase leading-tight mb-12 max-w-lg">
        "{item.text}"
      </p>
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-full border-2 border-accent p-1 mb-4">
          <img src={item.avatar} alt={item.author} className="w-full h-full rounded-full bg-black/5" />
        </div>
        <h4 className="font-display text-2xl uppercase">{item.author}</h4>
        <p className="text-black/40 text-sm font-medium">{item.role}</p>
      </div>
    </>
  );
}
