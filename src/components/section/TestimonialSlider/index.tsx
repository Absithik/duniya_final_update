import { TestimonialSliderAnimation } from "./animation";

export function TestimonialSlider() {
  const testimonials = [
    {
      text: "Best designer I've worked with! Fast, professional, and the website looks incredible. Highly recommend!",
      author: "Sarah Mitchell",
      role: "Founder of Bloom Studio",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      text: "Dean completely transformed our digital presence. His attention to detail and design sense is unmatched.",
      author: "James Wilson",
      role: "CEO at TechFlow",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James"
    },
    {
      text: "The process was seamless and the results exceeded our expectations. A true professional.",
      author: "Elena Rodriguez",
      role: "Marketing Director",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
    }
  ];

  return <TestimonialSliderAnimation testimonials={testimonials} />;
}
