import IconRing from "./IconRing";
import Decor from "./Decor";
import WaveDivider from "./WaveDivider";

type Props = { items: { icon: string; label: string }[]; leaves?: boolean };

// Orange band of icon + label items between two sections. Green leaves sit at the top corners and a
// 20px wave in the page colour closes it (both strips on Home sit between green and cream sections).
export default function IconStrip({ items, leaves = true }: Props) {
  return (
    <div className="relative overflow-hidden bg-action-accent">
      {leaves && <Decor kind="strip-left" opacity={1} className="left-0 top-0" />}
      {leaves && <Decor kind="strip-right" opacity={1} className="right-0 top-0" />}
      <div className="container-page relative grid grid-cols-2 items-start gap-x-4 gap-y-6 pb-12 pt-10 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-10 lg:justify-between *:last:odd:col-span-2">
        {items.map((i) => <IconRing key={i.label} {...i} />)}
      </div>
      <WaveDivider className="absolute inset-x-0 bottom-0 h-5! text-bg-page" />
    </div>
  );
}
