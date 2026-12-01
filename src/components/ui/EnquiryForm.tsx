"use client";
import { useId, useRef, useState, type FormEvent, type ReactNode, type Ref } from "react";
import { sendEnquiry } from "@/app/actions";
import { enquiryText } from "@/lib/enquiry";
import { site } from "@/lib/site";
import Button from "./Button";
import Icon from "./Icon";
import IconCircle from "./IconCircle";

// Form that emails its fields to the business. Sent: a thank-you popup. Not sent: an error under the form.
// Both offer the same details as a WhatsApp message.
// onSubmit rather than action={}: React clears the fields after an action, even when sending failed.
export default function EnquiryForm({ ref, className = "", children }: { ref?: Ref<HTMLFormElement>; className?: string; children: ReactNode }) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [whatsapp, setWhatsapp] = useState<string>(site.whatsappUrl);
  const popup = useRef<HTMLDialogElement>(null);
  const id = useId();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setPending(true);
    setFailed(false);
    setWhatsapp(`${site.whatsappUrl}?text=${encodeURIComponent(enquiryText(data))}`);
    const ok = await sendEnquiry(data).catch(() => false);
    setPending(false);
    setFailed(!ok);
    if (ok) popup.current?.showModal();
  }

  // method="post" so personal details never land in the address bar, even before JavaScript has loaded.
  return (
    <>
      <form ref={ref} method="post" onSubmit={onSubmit} className={className}>
        <fieldset disabled={pending} className="contents">{children}</fieldset>
        <div role="status" className="type-body">
          {pending && "Sending…"}
          {failed && (
            <p className="text-text-error">
              Sorry, your details could not be sent. Please try again, or{" "}
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="underline">send them on WhatsApp</a>
            </p>
          )}
        </div>
      </form>

      <dialog
        ref={popup}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-text`}
        className="m-auto w-[calc(100%-2.5rem)] max-w-110 rounded-[3px] bg-bg-surface p-8 text-text-primary backdrop:bg-black/50"
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <IconCircle size="lg" color="green"><Icon name="check" size={28} color="var(--color-neutral-white)" /></IconCircle>
          <h2 id={`${id}-title`} className="type-h3">Thank you!</h2>
          <p id={`${id}-text`} className="type-body">We have received your details and will reply within a few hours.</p>
          <Button type="button" onClick={() => popup.current?.close()}>OK</Button>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="type-body text-text-brand underline">Also send on WhatsApp</a>
        </div>
      </dialog>
    </>
  );
}
