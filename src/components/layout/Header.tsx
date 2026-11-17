import NavLink from "../ui/NavLink";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Logo from "./Logo";

const left = [["/", "Home"], ["/airport-transfers", "Airport Transfers"], ["/private-tours", "Private Tours"], ["/fleet", "Fleet"]];
const right = [["/experiences", "Experiences"], ["/about", "About"], ["/contact", "Contact"]];

function Links({ items }: { items: string[][] }) {
  return items.map(([href, label]) => <NavLink key={href} href={href}>{label}</NavLink>);
}

export default function Header() {
  return (
    <header className="border-b border-border-default bg-bg-page">
      {/* Desktop: links, centred logo, links + language + Book Now */}
      <div className="mx-auto hidden h-22 max-w-360 items-center px-12 lg:flex">
        <nav className="flex flex-1 gap-2"><Links items={left} /></nav>
        <Logo />
        <div className="flex flex-1 items-center justify-end gap-3">
          <Links items={right} />
          <span className="flex items-center gap-2 rounded-full border border-border-default px-3.5 py-2 type-nav">
            EN <Icon name="chevron-small" size={10} />
          </span>
          <Button size="medium" variant="accent" href="/booking">Book Now</Button>
        </div>
      </div>
      {/* Mobile: logo and menu icon; the menu opens as a native <details> panel */}
      <details className="group lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-2.5 [&::-webkit-details-marker]:hidden">
          <Logo />
          <Icon name="menu" size={28} />
        </summary>
        <nav className="flex flex-col gap-1 border-t border-border-default px-5 py-4">
          <Links items={[...left, ...right]} />
          <Button size="medium" variant="accent" href="/booking" className="mt-3 self-start">Book Now</Button>
        </nav>
      </details>
    </header>
  );
}
