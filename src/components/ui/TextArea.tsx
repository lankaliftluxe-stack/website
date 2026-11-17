import type { TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string };

// Multi-line field matching InputField (label above, mist border, green focus).
export default function TextArea({ label, id, className = "", ...props }: Props) {
  const fid = id ?? props.name ?? label;
  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label htmlFor={fid} className="type-input">{label}</label>
      <textarea
        id={fid}
        rows={4}
        className="min-h-30 w-full resize-y rounded-sm border-[1.5px] border-border-default bg-bg-surface px-4 py-3.5 type-body outline-none placeholder:text-text-disabled focus:border-2 focus:border-border-focus"
        {...props}
      />
    </div>
  );
}
