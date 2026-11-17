import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import FaqItem from "../ui/FaqItem";

// shortcut: only the first answer is in the design; the others are placeholders until LankaLiftLuxe confirms its policies.
const pending = "Answer to be confirmed by LankaLiftLuxe.";
const faqs = [
  { question: "What happens if my flight is delayed?", answer: "We track your flight, so your driver adjusts to your real arrival time and is waiting when you land. Final policy to be confirmed by LankaLiftLuxe." },
  { question: "How much luggage can I bring?", answer: pending },
  { question: "Do you provide child seats?", answer: pending },
  { question: "How do I pay for my booking?", answer: pending },
  { question: "What is your cancellation policy?", answer: pending },
];

export default function Faq() {
  return (
    <Section frond="right">
      <SectionHeading
        eyebrow="FAQ"
        title={<>Questions travellers <ScriptWord>often</ScriptWord> ask</>}
        subtitle="Can’t find your answer? Message us on WhatsApp and we’ll reply quickly."
      />
      <div className="w-full max-w-220">
        {faqs.map((f, i) => <FaqItem key={f.question} variant="line" group="faq" open={i === 0} {...f} />)}
      </div>
    </Section>
  );
}
