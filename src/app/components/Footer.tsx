import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import { Logo } from "./Logo";

// Only profiles that are live. LinkedIn and Facebook are hidden until their real URLs are confirmed.
const socials = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/cremsocial" },
];

const columns = [
  {
    title: "COMPANY",
    links: [
      { name: "About", path: "/about" },
      { name: "Services", path: "/services" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" },
    ],
  },
  {
    title: "SERVICES",
    links: [
      { name: "SEO Services Brampton", path: "/seo-services-brampton" },
      { name: "PPC & Google Ads", path: "/ppc-ads-agency-brampton" },
      { name: "Social Media Marketing", path: "/social-media-marketing-agency-brampton" },
      { name: "Google Business Profile", path: "/google-maps-seo-brampton" },
    ],
  },
];

const heading = { fontFamily: "Oswald, sans-serif", fontWeight: 700 };
const linkClass = "text-gray-700 hover:text-indigo-600 transition-colors text-sm";

export function Footer() {
  return (
    <footer className="relative border-t border-gray-200 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="p-8 md:p-10 rounded-3xl glass-card-matte">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] mb-10">
            <div>
              <Link to="/" className="inline-block mb-4">
                <Logo />
              </Link>
              <p className="text-gray-700 text-sm leading-relaxed mb-5 max-w-sm">
                Cremsocial is a Brampton digital marketing agency for local businesses and creators. We run SEO,
                Google Ads, social media and Google Business Profile campaigns that are measured in leads, calls and
                sales, and we explain every result in plain English. Marketing that actually works. No unicorn
                promises.
              </p>
              <div className="flex items-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cremsocial on ${social.name}`}
                    className="w-10 h-10 rounded-full border border-gray-200 bg-white/70 flex items-center justify-center text-gray-700 hover:text-indigo-600 hover:border-indigo-300 transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <h5 className="text-gray-900 mb-4 tracking-tight" style={heading}>
                  {col.title}
                </h5>
                <ul className="space-y-2">
                  {col.links.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className={linkClass}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h5 className="text-gray-900 mb-4 tracking-tight" style={heading}>
                CONTACT
              </h5>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-600" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=200+Malta+Ave+Unit+69+Brampton+ON+L6Y+6H8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Unit 69, 200 Malta Ave
                    <br />
                    Brampton, ON L6Y 6H8, Canada
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-600" />
                  <a href="mailto:shiv@cremsocial.com" className={linkClass}>
                    shiv@cremsocial.com
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-600" />
                  <a href="tel:+13658661643" className={linkClass}>
                    +1 (365) 866-1643
                  </a>
                </li>
              </ul>
              <Link
                to="/contact"
                className="inline-block mt-5 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm shadow-lg shadow-indigo-500/30"
                style={{ fontFamily: "Oswald, sans-serif", fontWeight: 500 }}
              >
                Book a Free Call
              </Link>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-2 text-gray-600 text-sm">
            <p>© 2026 Cremsocial. All rights reserved.</p>
            <p>Based in Brampton, Ontario</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
