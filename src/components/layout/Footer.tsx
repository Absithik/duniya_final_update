import Link from 'next/link';
import { Globe, Mail, MessageCircle, Video } from 'lucide-react';

const FOOTER_LINKS = {
  Company: [
    { name: 'About Us', href: '/about-us' },
    { name: 'Method', href: '/method' },
    { name: 'Mentors', href: '/mentors' },
    { name: 'Careers', href: '#' },
  ],
  Resources: [
    { name: 'Courses', href: '/courses' },
    { name: 'Exams', href: '/exams' },
    { name: 'Blog', href: '/blog' },
    { name: 'Support', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
};

const SOCIALS = [
  { icon: Globe, href: '#' },
  { icon: Mail, href: '#' },
  { icon: MessageCircle, href: '#' },
  { icon: Video, href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 dark:border-white/10 bg-background pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter mb-6 inline-block">
              Knowledge Duniya<span className="text-blue-500">.</span>
            </Link>
            <p className="text-foreground/60 max-w-md mb-8">
              Structured live mentor-guided online Hindi classes focused on Dakshina Bharat Hindi Prachar Sabha exams, spoken Hindi, and communication confidence for Tamil learners.
            </p>
            <div className="flex space-x-4">
              {SOCIALS.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center text-foreground/60 hover:bg-foreground/10 hover:text-foreground transition-all"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-3">
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h3 className="font-semibold text-foreground mb-4">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-foreground/60 hover:text-foreground text-sm transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/40 text-sm">
            © {new Date().getFullYear()} Knowledge Duniya. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <span className="text-sm font-medium text-foreground/40">Ready to start?</span>
            <Link href="/contact" className="text-sm font-medium text-blue-500 hover:text-blue-400">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
