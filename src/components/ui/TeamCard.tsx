import Card from "./Card";
import IconCircle from "./IconCircle";
import Icon from "./Icon";

export default function TeamCard({ name, role, className = "w-60" }: { name: string; role: string; className?: string }) {
  return (
    <Card className={`flex flex-col items-center gap-2.5 px-5 py-7 ${className}`}>
      <IconCircle size="xl" color="mist"><Icon name="person" size={44} /></IconCircle>
      <h3 className="type-h5">{name}</h3>
      <p className="type-body-small text-text-secondary">{role}</p>
    </Card>
  );
}
