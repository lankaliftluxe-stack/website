import NavLink from "../ui/NavLink";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Logo from "./Logo";

const left = [["/", "Home"], ["/airport-transfers", "Airport Transfers"], ["/private-tours", "Private Tours"], ["/fleet", "Fleet"]];
const right = [["/experiences", "Experiences"], ["/about", "About"], ["/contact", "Contact"]];

function Links({ items, active }: { items: string[][]; active?: string }) {
  return items.map(([href, label]) => <NavLink key={href} href={href} active={href === active}>{label}</NavLink>);
}

// `active` is the current path so the matching link gets the yellow underline.
export default function Header({ active }: { active?: string }) {
  return (
    <header className="border-b border-border-default bg-bg-page">
      {/* Desktop: links, centred logo, links + language + Book Now */}
      <div className="mx-auto hidden h-[88px] max-w-[1440px] items-center px-12 lg:flex">
        <nav className="flex flex-1 gap-2"><Links items={left} active={active} /></nav>
        <Logo />
        <div className="flex flex-1 items-center justify-end gap-3">
          <Links items={right} active={active} />
          <span className="flex items-center gap-2 rounded-full border border-border-default px-[14px] py-2 type-nav">
            EN <Icon name="chevron-small" size={10} />
          </span>
          <Button size="medium" variant="accent">Book Now</Button>
        </div>
      </div>
      {/* Mobile: logo and menu icon (menu panel not built yet) */}
      <div className="flex h-[86px] items-center justify-between px-5 lg:hidden">
        <Logo />
        <span aria-label="Menu" className="flex flex-col gap-1.5"><i className="h-0.5 w-6 bg-text-primary" /><i className="h-0.5 w-6 bg-text-primary" /><i className="h-0.5 w-6 bg-text-primary" /></span>
      </div>
    </header>
  );
}
