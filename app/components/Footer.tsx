import { Code, Globe, Mail, MessageCircle, Share2 } from "lucide-react";

const externalLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/MicrotronicTH",
    icon: Share2,
  },
  {
    label: "GitHub",
    href: "https://github.com/microtronic-thailand",
    icon: Code,
  },
  {
    label: "Discord",
    href: "https://discord.gg/ZBu8ARCW",
    icon: MessageCircle,
  },
  {
    label: "LINE",
    href: "https://lin.ee/nHRMd36",
    icon: Globe,
  },
  {
    label: "Email",
    href: "mailto:grids@microtronic.biz",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-rose-200/60 bg-white/95 text-slate-700">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-rose-500">
              Microtronic Thailand
            </p>
            <p className="max-w-2xl text-sm leading-7 text-slate-600">
              Official website for premium property curation and private purchase journeys. We combine modern design, confident investment selection, and warm service for feminine luxury living.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Legal</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>
                  <a href="https://microtronic-thailand.github.io/privacy-policy/?lang=en" className="transition hover:text-rose-500">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="https://microtronic-thailand.github.io/terms-conditions/" className="transition hover:text-rose-500">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Connect</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>
                  <a href="https://microtronic.biz/" className="transition hover:text-rose-500">
                    Official Website
                  </a>
                </li>
                <li className="text-slate-500">Email: grids@microtronic.biz</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-rose-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            © 2026 <span className="font-semibold text-slate-950">Microtronic Thailand</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-3">
            {externalLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700 transition hover:bg-rose-100 hover:text-rose-900"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
