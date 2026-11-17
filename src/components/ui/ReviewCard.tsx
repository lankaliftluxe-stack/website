import Image from "next/image";
import Card from "./Card";
import Icon from "./Icon";

type Props = { text: string; name: string; detail?: string; rating?: number; className?: string };

// Guest review. With `detail` it shows the larger Home layout (avatar, name, detail line);
// without it, the compact Components-page layout (name in green).
export default function ReviewCard({ text, name, detail, rating = 5, className = "w-90 max-w-full" }: Props) {
  const stars = <p role="img" aria-label={`${rating} out of 5 stars`} className="type-h5 text-action-accent">{"★".repeat(rating)}</p>;
  if (!detail) {
    return (
      <Card className={`flex flex-col gap-3.5 p-7 ${className}`}>
        {stars}
        <p className="type-body">{text}</p>
        <p className="type-body-bold text-text-brand">{name}</p>
      </Card>
    );
  }
  return (
    <Card bordered={false} className={`flex flex-col gap-5 p-8 text-text-primary ${className}`}>
      {/* shortcut: the Home design uses a fixed five-star image; switch to text stars if ratings below 5 are needed */}
      <Image src="/icons/ui/stars.svg" alt={`${rating} out of 5 stars`} width={116} height={20} />
      <p className="type-body-large">{text}</p>
      <div className="flex items-center gap-3">
        <Icon name="avatar" size={44} />
        <div className="flex flex-col gap-0.5">
          <p className="type-body-bold">{name}</p>
          <p className="type-body-small text-text-secondary">{detail}</p>
        </div>
      </div>
    </Card>
  );
}
