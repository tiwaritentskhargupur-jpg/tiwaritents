import { business } from "@/site.config";
import { phoneHref, whatsappHref } from "@/lib/links";
import { Icon } from "./Icon";

// Phones get a full-width bar; larger screens get floating buttons.
export function FloatingActions() {
  return (
    <aside
      aria-label={business.cta.quickContact}
      className="fixed z-50 inset-x-0 bottom-0 flex gap-3 border-t border-border-soft bg-ivory-light p-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:flex-col sm:items-end sm:border-0 sm:bg-transparent sm:p-0"
    >
      <a
        href={phoneHref()}
        aria-label={business.cta.callAria}
        className="flex items-center justify-center gap-2 flex-1 sm:flex-none h-12 sm:w-12 rounded-full bg-forest-dark text-ivory-light font-label text-label-lg shadow-lg hover:bg-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Icon name="call" />
        <span className="sm:hidden">{business.cta.callNow}</span>
      </a>
      <a
        href={whatsappHref(business.whatsappMessages.floating)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 flex-[2] sm:flex-none h-12 sm:px-6 rounded-full bg-whatsapp-green text-charcoal font-label text-label-lg shadow-xl hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
      >
        <Icon name="chat" />
        {business.cta.whatsappBar}
      </a>
    </aside>
  );
}
