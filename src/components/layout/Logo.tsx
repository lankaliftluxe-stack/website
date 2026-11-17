import Link from "next/link";

// Brand name with the script tagline. `onDark` switches the name to cream and left-aligns it (footer).
export default function Logo({ onDark }: { onDark?: boolean }) {
  return (
    <Link href="/" className={`flex flex-col ${onDark ? "items-start" : "items-center"}`}>
      <span className={`type-h4 ${onDark ? "text-text-on-brand" : "text-text-brand"}`}>LankaLiftLuxe</span>
      <span className="type-script-small text-text-highlight">Sri Lanka Journeys</span>
    </Link>
  );
}
