import Card from "./Card";
import IconCircle from "./IconCircle";
import Icon from "./Icon";

export default function TeamCard({ name, role }: { name: string; role: string }) {
  return (
    <Card className="flex w-60 flex-col items-center gap-2.5 px-5 py-7">
      <IconCircle size="xl" color="mist"><Icon name="person" size={44} /></IconCircle>
      <h3 className="type-h5">{name}</h3>
      <p className="type-body-small text-text-secondary">{role}</p>
    </Card>
  );
}
