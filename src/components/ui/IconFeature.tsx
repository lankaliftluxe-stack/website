import Icon from "./Icon";

type Props = { icon: string; title: string; text: string; stacked?: boolean; textClass?: string };

// Yellow icon circle with a title and a line of text. Side by side (52px circle) for "what's included" lists,
// or `stacked` (60px circle above) for "why travel with us" rows. Title colour comes from the section.
export default function IconFeature({ icon, title, text, stacked, textClass = "" }: Props) {
  return (
    <div className={`flex items-start ${stacked ? "flex-col gap-3.5" : "gap-4"}`}>
      <span className={`flex shrink-0 items-center justify-center rounded-full bg-action-accent ${stacked ? "size-15" : "size-13"}`}>
        <Icon name={icon} size={stacked ? 30 : 26} color="var(--color-derived-green-dark)" />
      </span>
      <div className="flex flex-col gap-1.5">
        <h3 className="type-h5">{title}</h3>
        <p className={`type-body ${textClass}`}>{text}</p>
      </div>
    </div>
  );
}
