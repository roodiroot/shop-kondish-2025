import { ArrowRight, Calculator, Gem, Headset, Percent, Phone, ShieldCheck, UsersRound } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";

import BaseContainer from "@/components/general/containers/base-container";
import FButton from "@/components/general/fbutton";
import { Icon } from "@/components/ui/icon";

const benefits = [
  { title: "15 лет", description: "на рынке", icon: Gem },
  { title: "Свой", description: "монтаж", icon: UsersRound },
  { title: "Гарантия", description: "до 5 лет", icon: ShieldCheck },
  { title: "Честные", description: "цены", icon: Percent },
];

const phone = process.env.NEXT_PUBLIC_PHONE || "+79153294209";
const contacts = [
  { label: "Позвонить", text: "Позвонить", href: `tel:${phone}`, icon: Phone, color: "bg-emerald-700", external: false },
  { label: "Написать в Telegram", text: "Telegram", href: process.env.NEXT_PUBLIC_TELEGRAM, icon: FaTelegramPlane, color: "bg-sky-700", external: true },
  { label: "Написать в MAX", text: "MAX", href: process.env.NEXT_PUBLIC_MAX, icon: Icon.max, color: "bg-indigo-600", external: true },
];

const contactLinkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1 pl-1 pr-3 text-sm font-bold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function CustomerSupportSection() {
  return (
    <BaseContainer
      aria-label="Связаться с нами и преимущества Kondish"
      className="my-9 space-y-8 sm:my-12 sm:space-y-10"
    >
      <div role="group" aria-label="Связаться с нами" className="grid gap-3 md:grid-cols-[1.15fr_1fr] md:gap-4">
        <FButton className="group relative isolate flex min-h-52 flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-br from-orange-200 via-orange-300 to-orange-500 p-5 text-left text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-950 sm:p-7">
          <Calculator
            aria-hidden="true"
            strokeWidth={1}
            className="pointer-events-none absolute -bottom-9 -right-8 -z-10 size-52 rotate-12 text-orange-950/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-6 sm:size-64"
          />
          <span className="block max-w-[15ch] text-3xl font-black leading-none tracking-tight lg:text-4xl">
            Рассчитать стоимость с установкой
          </span>
          <span className="inline-flex min-h-11 items-center gap-3 rounded-full bg-zinc-950 px-4 py-2 text-sm font-bold text-white group-hover:bg-zinc-800">
            Оставить заявку
            <ArrowRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </span>
        </FButton>

        <div className="flex flex-col justify-between gap-5 rounded-3xl bg-zinc-950 p-5 text-white sm:p-7">
          <div>
            <div className="mb-4 grid size-11 place-items-center rounded-xl bg-orange-400/20 text-orange-300">
              <Headset aria-hidden="true" className="size-6" />
            </div>
            <h2 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl">Поможем с выбором</h2>
            <p className="mt-1 text-sm text-zinc-300 sm:text-base">Бесплатная консультация</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {contacts.map(({ label, text, href, icon: ContactIcon, color, external }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={contactLinkClass}
                >
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full ${color}`}>
                    <ContactIcon aria-hidden="true" className="size-4" />
                  </span>
                  {text}
                </a>
              ) : null,
            )}
          </div>
        </div>
      </div>

      <div>
        <h2 className="flex items-center gap-3 text-2xl font-black leading-tight tracking-tight sm:text-3xl">
          <span aria-hidden="true" className="h-7 w-1 shrink-0 rounded-full bg-primary" />
          Почему выбирают нас
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 lg:grid-cols-4">
          {benefits.map(({ title, description, icon: BenefitIcon }) => (
            <li
              key={title}
              className="flex flex-col items-start gap-3 rounded-2xl border border-primary/20 bg-gradient-to-b from-primary/10 to-card p-3.5 text-card-foreground sm:gap-4 sm:p-5"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-background text-primary sm:size-12">
                <BenefitIcon aria-hidden="true" className="size-5 sm:size-6" />
              </span>
              <div className="min-w-0 text-sm leading-tight sm:text-base">
                <span className="block text-base font-black sm:text-xl">{title}</span>
                <span className="block text-muted-foreground">{description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </BaseContainer>
  );
}
