import Card from "./Card";
import IconCircle from "./IconCircle";

// "How it works" step: numbered yellow circle, title and text.
export default function StepCard({ step, title, text }: { step: number; title: string; text: string }) {
  return (
    <Card className="flex w-[300px] flex-col items-start gap-3 p-7">
      <IconCircle><span className="type-h5">{step}</span></IconCircle>
      <h3 className="type-h5">{title}</h3>
      <p className="type-body text-text-secondary">{text}</p>
    </Card>
  );
}
