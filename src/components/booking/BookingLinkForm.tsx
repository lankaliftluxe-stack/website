"use client";
import { useRouter } from "next/navigation";
import type { FormEvent, ReactNode } from "react";
import { contactKeys, saveContact } from "./contactStore";

// Quote form that continues on /booking. Name, email and phone travel in sessionStorage, never in the URL.
export default function BookingLinkForm({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter();
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    saveContact(data);
    const query = new URLSearchParams();
    data.forEach((value, key) => {
      if (!contactKeys.includes(key) && value) query.set(key, String(value));
    });
    router.push(`/booking?${query}`);
  }
  // method="post" so personal details never land in the address bar, even before JavaScript has loaded.
  return <form action="/booking" method="post" onSubmit={onSubmit} className={className}>{children}</form>;
}
