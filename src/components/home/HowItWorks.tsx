import Image from "next/image";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import Eyebrow from "../ui/Eyebrow";
import Icon from "../ui/Icon";
import IconCircle from "../ui/IconCircle";
import PlayOnView from "../ui/PlayOnView";
import { flightRoute } from "./flight-route";
import { destination, getRoutes } from "@/sanity/routes";

// Hidden until the map scrolls into view (see PlayOnView), then fade up / pop in. Delays match when the plane
// reaches each stop: 17% (1s), 50% (3s) and 83% (5s) of the 6s flight. Hiding is instant; delays apply only on play.
const reveal = "transition duration-700 ease-out group-data-[state=idle]/play:translate-y-6 group-data-[state=idle]/play:opacity-0 group-data-[state=idle]/play:duration-0";
const pop = "transition duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-data-[state=idle]/play:scale-0 group-data-[state=idle]/play:opacity-0 group-data-[state=idle]/play:duration-0";

const steps = [
  { icon: "online-chat", title: "Request a quote", text: "Send your flight, destination and group size by form or WhatsApp. You get a fixed price back." },
  { icon: "price-tag", title: "Confirm your booking", text: "Approve the price and you are booked. No hidden fees and no surprises on the day." },
  { icon: "identity-card", title: "Meet your driver", text: "Your driver tracks your flight and waits at arrivals with your name on a board." },
];

function StepCard({ step, icon, title, text, className = "" }: (typeof steps)[number] & { step: number; className?: string }) {
  return (
    <article className={`flex flex-col gap-3 rounded-[3px] bg-bg-surface p-7 text-text-primary ${className}`}>
      <div className="flex items-center gap-3">
        <IconCircle><Icon name={icon} size={22} color="var(--color-derived-green-dark)" /></IconCircle>
        <Eyebrow color="text-text-highlight-strong">Step 0{step}</Eyebrow>
      </div>
      <h3 className="type-h4">{title}</h3>
      <p className="type-body text-text-secondary">{text}</p>
    </article>
  );
}

function Stop({ n, className }: { n: string; className: string }) {
  return (
    <span className={`absolute flex size-17 items-center justify-center rounded-full border-4 border-neutral-white bg-bg-brand type-h4 text-neutral-white ${className}`}>{n}</span>
  );
}

export default async function HowItWorks() {
  // the example quote uses the real CMB → Kandy price
  const kandy = (await getRoutes({ width: 640, height: 300 })).find((r) => destination(r.title) === "Kandy");
  const price = kandy?.price.replace(/^from\s*/i, "") ?? "€65";
  return (
    <Section tone="accent" sprigs next="brand" frond="right" className="gap-14">
      <SectionHeading
        tone="accent"
        eyebrow="How it works"
        title={<>Your journey in <ScriptWord>three</ScriptWord> easy steps</>}
        subtitle="From your first message to the moment your driver greets you at arrivals."
      />

      {/* Below 1280px: the three steps as a simple list */}
      <div className="grid w-full gap-6 md:grid-cols-3 xl:hidden">
        {steps.map((s, i) => <StepCard key={s.title} step={i + 1} {...s} />)}
      </div>

      {/* 1280px and up: the journey map. Cards use % of the 1280px Figma frame; the route is its exact 403x743 size,
          centred, so the plane's motion path (px) lines up. Tops are px. On scroll-in the plane flies the route,
          the road draws in behind it, and each stop and its cards appear as the plane passes (6s). */}
      <PlayOnView className="relative hidden h-205 w-full xl:block">
        <div className="absolute left-[calc(50%-201.5px)] top-10 h-185.75 w-100.75">
          <svg width={403} height={743} viewBox="0 0 403 743" aria-hidden className="overflow-visible">
            <mask id="road-reveal" maskUnits="userSpaceOnUse" x="-20" y="-20" width="443" height="783">
              <path
                d={flightRoute}
                pathLength={1}
                fill="none"
                stroke="white"
                strokeWidth={14}
                strokeDasharray="1 1"
                className="group-data-[state=idle]/play:[stroke-dashoffset:1] group-data-[state=play]/play:animate-[draw-road_6s_linear_forwards]"
              />
            </mask>
            <image href="/decor/flight-path.svg" width={403} height={743} mask="url(#road-reveal)" />
          </svg>
          <span
            style={{ offsetPath: `path("${flightRoute}")` }}
            className="absolute left-0 top-0 flex size-16 items-center justify-center rounded-full bg-neutral-white shadow-lg group-data-[state=play]/play:animate-[fly_6s_linear_forwards,land_400ms_ease-in_6s_forwards]"
          >
            {/* the icon's nose points up-right; +45deg aims it along the direction of travel */}
            <Icon name="airplane" size={30} color="var(--color-text-brand)" className="rotate-45" />
          </span>
        </div>
        <Stop n="01" className={`left-[calc(50%-235.5px)] top-36.5 ${pop} group-data-[state=play]/play:delay-1000`} />
        <Stop n="02" className={`left-[calc(50%+166px)] top-94 ${pop} group-data-[state=play]/play:delay-3000`} />
        <Stop n="03" className={`left-[calc(50%-235.5px)] top-151.5 ${pop} group-data-[state=play]/play:delay-4900`} />

        <StepCard step={1} {...steps[0]} className={`absolute left-[1.56%] top-16.5 w-[29.69%] ${reveal} group-data-[state=play]/play:delay-1000`} />
        <StepCard step={2} {...steps[1]} className={`absolute left-[68.75%] top-80 w-[29.69%] ${reveal} group-data-[state=play]/play:delay-3000`} />
        <StepCard step={3} {...steps[2]} className={`absolute left-[1.56%] top-134.5 w-[29.69%] ${reveal} group-data-[state=play]/play:delay-4900`} />

        {/* WhatsApp-style chat preview */}
        <div className={`absolute left-[68.75%] top-7.5 flex w-[29.69%] flex-col gap-3 rounded-2xl bg-derived-green-dark p-5 text-neutral-white ${reveal} group-data-[state=play]/play:delay-1300`}>
          <div className="flex items-center gap-2.5">
            <span className="size-8 rounded-full bg-action-accent" />
            <div>
              <p className="type-body-bold">LankaLiftLuxe</p>
              <p className="type-caption">online</p>
            </div>
          </div>
          <p className="max-w-62.5 rounded-xl bg-neutral-white px-3.5 py-2.5 type-body-small text-text-primary">Hi! 2 adults landing at CMB on 20 Dec, 14:20. Going to Kandy.</p>
          <p className="max-w-62.5 rounded-xl bg-bg-brand px-3.5 py-2.5 type-body-small">Ayubowan! Fixed price {price} in a comfort sedan, driver included. Shall I book it?</p>
        </div>

        {/* Booking ticket with "paid" stamp */}
        <div className={`absolute left-[1.56%] top-85 flex overflow-clip rounded-[3px] bg-bg-surface text-text-primary ${reveal} group-data-[state=play]/play:delay-3300`}>
          <div className="flex flex-col gap-2.5 py-6 pl-6 pr-5">
            <Eyebrow color="text-text-highlight-strong">Booking confirmed</Eyebrow>
            <p className="type-h3">CMB → Kandy</p>
            <p className="flex gap-4 type-caption text-text-secondary"><span>20 Dec · 14:20</span><span>Comfort Sedan</span><span>2 guests</span></p>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 bg-bg-brand px-5 py-6 text-neutral-white">
            <span className="type-overline">Fixed</span>
            <span className="type-h3">{price}</span>
          </div>
        </div>
        <span className={`absolute left-[16.4%] top-80 -rotate-10 rounded-[3px] border-2 border-border-brand px-3 py-1.5 type-overline text-text-brand ${pop} group-data-[state=play]/play:delay-3900`}>Paid in full</span>

        {/* Arrival photo with a name board */}
        <div className={`absolute left-[68.75%] top-138 h-57.5 w-[29.69%] ${reveal} group-data-[state=play]/play:delay-5200`}>
          <Image src="/images/home/how-it-works/1.jpg" alt="Guests waving from a Sri Lankan train" fill sizes="380px" className="rounded-[3px] object-cover" />
        </div>
        <div className={`absolute left-[66.5%] top-182 flex rotate-6 flex-col items-center gap-0.5 rounded-[3px] bg-bg-surface px-5 py-3.5 ${pop} group-data-[state=play]/play:delay-5600`}>
          <Eyebrow color="text-text-highlight-strong">Welcome</Eyebrow>
          <span className="type-h4 text-text-primary">Emma &amp; James</span>
        </div>

        <span className={`absolute left-[36.9%] top-194 flex items-center gap-2.5 rounded-full bg-neutral-white py-3 pl-5 pr-6 type-body-bold text-text-brand ${pop} group-data-[state=play]/play:delay-6000`}>
          <Icon name="vacations" size={22} color="var(--color-text-brand)" />
          Ayubowan! Welcome to Sri Lanka
        </span>
      </PlayOnView>
    </Section>
  );
}
