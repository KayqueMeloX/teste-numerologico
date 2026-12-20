import { useEffect } from "react";
import { CHECKOUT_CONFIG } from "@/config/checkout";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    pixelId?: string;
  }
}

export function FunnelPixels() {
  useEffect(() => {
    const metaId = CHECKOUT_CONFIG.metaPixelId.trim();
    const utmifyId = CHECKOUT_CONFIG.utmifyPixelId.trim();

    if (metaId && !document.getElementById("ttp-meta-pixel")) {
      const script = document.createElement("script");
      script.id = "ttp-meta-pixel";
      script.innerHTML = `
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', ${JSON.stringify(metaId)});
        fbq('track', 'PageView');
      `;
      document.head.appendChild(script);
    }

    if (utmifyId && !document.getElementById("ttp-utmify-pixel")) {
      window.pixelId = utmifyId;
      const script = document.createElement("script");
      script.id = "ttp-utmify-pixel";
      script.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
      script.async = true;
      script.defer = true;
      script.setAttribute("data-pixel-id", utmifyId);
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
