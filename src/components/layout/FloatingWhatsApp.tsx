import Icon from "../ui/Icon";

// Fixed bottom-right chat button. Set href to the real WhatsApp link.
export default function FloatingWhatsApp({ href = "#" }: { href?: string }) {
  return (
    <a href={href} className="type-button fixed bottom-6 right-6 z-50 flex items-center gap-[10px] rounded-full bg-action-primary py-[14px] pl-5 pr-6 text-white shadow-button">
      <Icon name="whatsapp" size={26} />
      Chat on WhatsApp
    </a>
  );
}
