import InputField from "./InputField";

// Name, email and phone: every form on the site asks for these.
export default function ContactFields() {
  return (
    <>
      <InputField name="name" label="Full name" placeholder="Your name" autoComplete="name" required />
      <InputField name="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" required />
      <InputField name="phone" type="tel" label="WhatsApp / phone" placeholder="+00 000 000 000" autoComplete="tel" required />
    </>
  );
}
