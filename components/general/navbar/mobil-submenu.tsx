"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const MobilSubmenu = () => {
  const submenuRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const submenu = submenuRef.current;
    if (!submenu) return;

    const getScrollPosition = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(window.scrollY, maxScroll));
    };

    let previousPosition = getScrollPosition();
    const handleScroll = () => {
      const position = getScrollPosition();

      if (position !== previousPosition) {
        setVisible(position < submenu.offsetHeight || position < previousPosition);
        previousPosition = position;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={submenuRef}
      className="pointer-events-none absolute inset-x-0 top-full h-9 overflow-hidden lg:hidden"
    >
      <div
        inert={!visible}
        className={cn(
          "flex h-full items-center justify-between border-b border-gray-200 bg-white px-4 motion-safe:transition-transform motion-safe:duration-200",
          visible ? "pointer-events-auto translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="px-2 flex items-center gap-2 border-r">
          <MapPin size={20} className="text-gray-600" />
          <span className="text-xs font-bold">Москва</span>
        </div>
        <div className="px-2  text-xs font-bold">
          <a href="tel:+79153294209">+7 (915) 329-42-09</a>
        </div>
        <div>
          <div className="pl-3 pr-2 relative text-xs text-gray-600 before:size-1.5 before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-green-500">
            Работаем
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobilSubmenu;
