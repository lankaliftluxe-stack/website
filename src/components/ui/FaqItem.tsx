import Card from "./Card";
import Icon from "./Icon";

// Static (closed) FAQ row. Expand/collapse is not built yet.
export default function FaqItem({ question }: { question: string }) {
  return (
    <Card className="flex w-[360px] max-w-full items-center justify-between gap-4 px-6 py-5">
      <p className="type-body-bold flex-1">{question}</p>
      <Icon name="plus" size={22} />
    </Card>
  );
}
