export const contactKeys = ["name", "email", "phone"];
const key = "booking-contact";

export function saveContact(data: FormData) {
  try {
    sessionStorage.setItem(key, JSON.stringify(Object.fromEntries(contactKeys.map((k) => [k, String(data.get(k) ?? "")]))));
  } catch {} // storage blocked: the visitor retypes the details on /booking
}

export function fillContact(form: HTMLFormElement) {
  try {
    const saved: Record<string, string> = JSON.parse(sessionStorage.getItem(key) ?? "{}");
    for (const k of contactKeys) {
      const input = form.elements.namedItem(k);
      if (input instanceof HTMLInputElement && saved[k]) input.value = saved[k];
    }
  } catch {}
}
