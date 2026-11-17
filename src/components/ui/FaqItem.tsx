import Card from "./Card";
import Icon from "./Icon";

type Props = { question: string; answer?: string; open?: boolean; variant?: "card" | "line"; group?: string; className?: string };

// Question that expands to show the answer (native <details>, no JS).
// "card": bordered card with a plus icon (Components page). "line": divider row with an orange +/− (Home FAQ).
// Items sharing the same `group` act as an accordion: opening one closes the others (native <details name>).
export default function FaqItem({ question, answer, open, variant = "card", group, className = "w-90 max-w-full" }: Props) {
  if (variant === "line") {
    return (
      <details name={group} open={open} className="group w-full border-b border-border-default py-6">
        <summary className="flex cursor-pointer list-none items-center gap-6 [&::-webkit-details-marker]:hidden">
          <span className="type-button-large flex-1 text-text-primary">{question}</span>
          <span aria-hidden className="type-h4 text-text-highlight">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
        </summary>
        {answer && <p className="type-body mt-3 text-text-secondary">{answer}</p>}
      </details>
    );
  }
  return (
    <Card className={className}>
      <details name={group} open={open} className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
          <span className="type-body-bold flex-1">{question}</span>
          <Icon name="plus" size={22} className="group-open:rotate-45" />
        </summary>
        {answer && <p className="type-body px-6 pb-5 text-text-secondary">{answer}</p>}
      </details>
    </Card>
  );
}
