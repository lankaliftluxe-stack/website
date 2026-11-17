import Card from "./Card";
import Badge from "./Badge";

// One day of a sample itinerary: yellow "Day n" tag, title and a short line.
export default function DayCard({ day, title, text }: { day: number; title: string; text: string }) {
  return (
    <Card className="flex flex-col items-start gap-2 px-5 py-5.5 text-text-primary">
      <Badge className="px-3 py-1 type-caption">Day {day}</Badge>
      <h3 className="type-h5">{title}</h3>
      <p className="type-body-small text-text-secondary">{text}</p>
    </Card>
  );
}
