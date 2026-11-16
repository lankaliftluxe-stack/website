import type { SelectHTMLAttributes } from "react";
import Icon from "./Icon";

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label: string; helper?: string; placeholder?: string; options: string[] };

export default function Select({ label, helper, placeholder = "Select an option", options, id, disabled, className = "", ...props }: Props) {
  const fid = id ?? props.name ?? label;
  return (
    <div className={`flex w-[360px] max-w-full flex-col gap-2 ${className}`}>
      <label htmlFor={fid} className={`type-input ${disabled ? "text-text-disabled" : ""}`}>{label}</label>
      <div className="relative">
        <select
          id={fid}
          disabled={disabled}
          defaultValue=""
          className="peer w-full appearance-none rounded-sm border-[1.5px] border-border-default bg-bg-surface py-3 pl-4 pr-10 type-body outline-none invalid:text-text-disabled focus:border-2 focus:border-border-focus disabled:bg-bg-muted disabled:text-text-disabled"
          required
          {...props}
        >
          <option value="" disabled hidden>{placeholder}</option>
          {options.map((o) => <option key={o} className="text-text-primary">{o}</option>)}
        </select>
        <Icon name="chevron" size={12} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 peer-disabled:hidden" />
        <Icon name="chevron-disabled" size={12} className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 peer-disabled:block" />
      </div>
      {helper && <span className="type-caption text-text-secondary">{helper}</span>}
    </div>
  );
}
