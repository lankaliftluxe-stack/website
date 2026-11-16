import Logo from "./Logo";
import FooterColumn from "./FooterColumn";
import Icon from "../ui/Icon";

const explore = [
  { label: "Airport Transfers", href: "/airport-transfers" },
  { label: "Private Tours", href: "/private-tours" },
  { label: "Experiences", href: "/experiences" },
  { label: "Fleet", href: "/fleet" },
];
const company = [
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];
const contact = [{ label: "hello@example.com" }, { label: "+94 00 000 0000" }, { label: "WhatsApp" }, { label: "Colombo, Sri Lanka" }];
const payments = ["Visa", "Mastercard", "PayPal", "Bank Transfer", "Cash"];

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-on-brand">
      <div className="h-1 bg-sunset" />
      <div className="container-page flex flex-col gap-12 pb-14 pt-[72px] lg:flex-row lg:gap-16">
        <div className="flex flex-col items-start gap-3 lg:w-[340px]">
          <Logo onDark />
          <p className="type-body opacity-80">Private airport transfers and tours across Sri Lanka, driven by friendly local professionals.</p>
        </div>
        <FooterColumn title="Explore" items={explore} />
        <FooterColumn title="Company" items={company} />
        <FooterColumn title="Contact" items={contact} />
      </div>
      <div className="border-t border-text-on-brand/40">
        <div className="container-page flex flex-col justify-between gap-4 py-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <Icon name="shield-badge-light" />
            <div>
              <p className="type-body-bold">Licensed by SLTDA</p>
              <p className="type-caption">Sri Lanka Tourism Development Authority · Reg. No. SLTDA/XXXX/XX</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-[10px]">
            <span className="type-caption">We accept</span>
            {payments.map((p) => <span key={p} className="rounded-[3px] border border-text-on-brand px-3 py-1.5 type-input">{p}</span>)}
          </div>
        </div>
      </div>
      <div className="border-t border-text-on-brand/40">
        <div className="container-page flex flex-col justify-between gap-2 py-6 type-caption opacity-70 lg:flex-row">
          <p>© 2026 LankaLiftLuxe. All rights reserved.</p>
          <p>Privacy Policy &nbsp;·&nbsp; Terms &amp; Conditions &nbsp;·&nbsp; Cancellation Policy</p>
        </div>
      </div>
    </footer>
  );
}
