import Icon from "../ui/Icon";
import { site } from "@/lib/site";

// Fixed bottom-right chat button.
export default function FloatingWhatsApp() {
  return (
    <a href={site.whatsappUrl} className="type-button fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-action-primary py-3.5 pl-5 pr-6 text-neutral-white shadow-button">
      <Icon name="whatsapp" size={26} />
      Chat on WhatsApp
    </a>
  );
}
