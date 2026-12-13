"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEcommerce } from "@/hooks/use-ecommerce";

export function MetrikaTracker() {
  const { hit } = useEcommerce();
  const pathName = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathName) return;
    hit(window.location.href);
  }, [pathName, searchParams]);

  return (
    <>
      <Script id="yandex-metrika">
        {`
        (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
        })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=105133061', 'ym');

        ym(105133061, 'init', {defer: true, ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true});

        window.dataLayer = window.dataLayer || [];
      `}
      </Script>
      <Script
        src="//cdn.callibri.ru/callibri.js"
        type="text/javascript"
        charSet="utf-8"
        defer
        strategy="afterInteractive"
      />
    </>
  );
}
