import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; helper?: string; error?: boolean };

export default function InputField({ label, helper, error, id, disabled, className = "", ...props }: Props) {
  const fid = id ?? props.name ?? label;
  const border = error
    ? "border-2 border-border-error"
    : "border-[1.5px] border-border-default focus:border-2 focus:border-border-focus";
  return (
    <div className={`flex w-[360px] max-w-full flex-col gap-2 ${className}`}>
      <label htmlFor={fid} className={`type-input ${disabled ? "text-text-disabled" : ""}`}>{label}</label>
      <input
        id={fid}
        disabled={disabled}
        className={`rounded-sm bg-bg-surface px-4 py-3 type-body outline-none placeholder:text-text-disabled disabled:bg-bg-muted disabled:text-text-disabled ${border}`}
        {...props}
      />
      {helper && <span className={`type-caption ${error ? "text-text-error" : "text-text-secondary"}`}>{helper}</span>}
    </div>
  );
}
