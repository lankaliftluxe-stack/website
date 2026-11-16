import Card from "./Card";

type Props = { text: string; name: string; rating?: number };

export default function ReviewCard({ text, name, rating = 5 }: Props) {
  return (
    <Card className="flex w-[360px] max-w-full flex-col gap-[14px] p-7">
      <p role="img" aria-label={`${rating} out of 5 stars`} className="type-h5 text-action-accent">{"★".repeat(rating)}</p>
      <p className="type-body">{text}</p>
      <p className="type-body-bold text-text-brand">{name}</p>
    </Card>
  );
}
