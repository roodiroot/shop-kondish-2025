"use client";

import { useId } from "react";
import {
  ChevronRightIcon,
  PhoneIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { MessageCircle } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const phone = process.env.NEXT_PUBLIC_PHONE;
const contacts = [
  { label: "Позвонить", href: phone && `tel:${phone}`, icon: PhoneIcon, external: false },
  { label: "Написать в Telegram", href: process.env.NEXT_PUBLIC_TELEGRAM, icon: FaTelegramPlane, external: true },
  { label: "Написать в MAX", href: process.env.NEXT_PUBLIC_MAX, icon: Icon.max, external: true },
].filter(({ href }) => Boolean(href));

export default function FloatingContacts() {
  const titleId = useId();

  if (!contacts.length) return null;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          size="icon"
          aria-label="Связаться с нами"
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 size-14 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:transition-[background-color,box-shadow,transform] motion-safe:active:scale-95 sm:bottom-6 sm:right-6 [&_svg]:size-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-primary/50 opacity-0 motion-safe:group-data-[state=closed]:animate-[contact-pulse_4s_ease-out_infinite]"
          />
          <MessageCircle
            aria-hidden="true"
            className="absolute group-data-[state=open]:scale-75 group-data-[state=open]:opacity-0 motion-safe:transition-[opacity,transform] motion-safe:duration-200"
          />
          <XMarkIcon
            aria-hidden="true"
            className="absolute scale-75 opacity-0 group-data-[state=open]:scale-100 group-data-[state=open]:opacity-100 motion-safe:transition-[opacity,transform] motion-safe:duration-200"
          />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        aria-labelledby={titleId}
        side="top"
        align="end"
        sideOffset={12}
        collisionPadding={16}
        className="w-72 max-w-[var(--radix-popover-content-available-width)] max-h-[var(--radix-popover-content-available-height)] overflow-auto origin-[var(--radix-popover-content-transform-origin)] rounded-[20px] p-2 shadow-xl data-[state=open]:duration-200 data-[state=closed]:duration-150 motion-reduce:!animate-none"
      >
        <h2 id={titleId} className="px-3 pb-2 pt-2 text-sm font-semibold">
          Связаться с нами
        </h2>
        <ul className="space-y-1">
          {contacts.map(({ label, href, icon: ContactIcon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary motion-safe:transition-colors"
              >
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary [&_svg]:size-[18px]">
                  <ContactIcon fill="currentColor" />
                </span>
                {label}
                <ChevronRightIcon aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
