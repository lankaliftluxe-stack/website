import type { InputHTMLAttributes } from "react";
import Icon from "./Icon";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; helper?: string; error?: boolean; icon?: string };

export default function InputField({ label, helper, error, icon, id, disabled, className = "", ...props }: Props) {
  const fid = id ?? props.name ?? label;
  const border = error
    ? "border-2 border-border-error"
    : "border-[1.5px] border-border-default focus:border-2 focus:border-border-focus";
  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label htmlFor={fid} className={`type-input ${disabled ? "text-text-disabled" : ""}`}>{label}</label>
      <div className="relative">
        <input
          id={fid}
          disabled={disabled}
          className={`w-full rounded-sm bg-bg-surface px-4 py-3 type-body outline-none placeholder:text-text-disabled disabled:bg-bg-muted disabled:text-text-disabled ${icon ? "pr-11" : ""} ${border}`}
          {...props}
        />
        {icon && <Icon name={icon} size={18} color="var(--color-text-secondary)" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />}
      </div>
      {helper && <span className={`type-caption ${error ? "text-text-error" : "text-text-secondary"}`}>{helper}</span>}
    </div>
  );
}
