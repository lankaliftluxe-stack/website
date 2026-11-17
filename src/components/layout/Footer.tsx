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

// Desktop shows everything; on mobile the Contact column, licence/payments row and policy links are hidden (as in the mobile design).
export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-on-brand">
      <div className="hidden h-1 bg-sunset lg:block" />
      <div className="container-page flex flex-col gap-6 pb-8 pt-12 lg:flex-row lg:gap-16 lg:pb-14 lg:pt-18">
        <div className="flex flex-col items-start gap-3 lg:w-85">
          <Logo onDark />
          <p className="type-body lg:opacity-80">Private airport transfers and tours across Sri Lanka, driven by friendly local professionals.</p>
        </div>
        <div className="flex gap-6 lg:contents">
          <FooterColumn title="Explore" items={explore} />
          <FooterColumn title="Company" items={company} />
        </div>
        <FooterColumn title="Contact" items={contact} className="hidden lg:flex" />
        <p className="type-caption lg:hidden">© LankaLiftLuxe. All rights reserved.</p>
      </div>
      <div className="hidden border-t border-text-on-brand/40 lg:block">
        <div className="container-page flex items-center justify-between py-6">
          <div className="flex items-center gap-3">
            <Icon name="shield-badge" />
            <div>
              <p className="type-body-bold">Licensed by SLTDA</p>
              <p className="type-caption">Sri Lanka Tourism Development Authority · Reg. No. SLTDA/XXXX/XX</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="type-caption">We accept</span>
            {payments.map((p) => <span key={p} className="rounded-[3px] border border-text-on-brand px-3 py-1.5 type-input">{p}</span>)}
          </div>
        </div>
      </div>
      <div className="hidden border-t border-text-on-brand/40 lg:block">
        <div className="container-page flex justify-between py-6 type-caption opacity-70">
          <p>© 2026 LankaLiftLuxe. All rights reserved.</p>
          <p>Privacy Policy &nbsp;·&nbsp; Terms &amp; Conditions &nbsp;·&nbsp; Cancellation Policy</p>
        </div>
      </div>
    </footer>
  );
}
