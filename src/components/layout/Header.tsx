import NavLink from "../ui/NavLink";
import Button from "../ui/Button";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

const left = [["/", "Home"], ["/airport-transfers", "Airport Transfers"], ["/private-tours", "Private Tours"], ["/fleet", "Fleet"]];
const right = [["/experiences", "Experiences"], ["/about", "About"], ["/contact", "Contact"]];

function Links({ items }: { items: string[][] }) {
  return items.map(([href, label]) => <NavLink key={href} href={href}>{label}</NavLink>);
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-default bg-bg-page">
      {/* Desktop: links, centred logo, links + Book Now */}
      <div className="mx-auto hidden h-22 max-w-360 items-center px-12 lg:flex">
        <nav className="flex flex-1 gap-2"><Links items={left} /></nav>
        <Logo />
        <div className="flex flex-1 items-center justify-end gap-3">
          <Links items={right} />
          <Button size="medium" variant="accent" href="/booking">Book Now</Button>
        </div>
      </div>
      {/* Mobile: logo and menu icon; the menu opens as a native <details> panel */}
      <MobileMenu logo={<Logo />}>
        <Links items={[...left, ...right]} />
        <Button size="medium" variant="accent" href="/booking" className="mt-3 self-start">Book Now</Button>
      </MobileMenu>
    </header>
  );
}
