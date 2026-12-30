import { HandCard, type HandCardProps } from "./HandCard";

const steps: HandCardProps[] = [
  {
    hand: "heart",
    color: "blue",
    title: "Start with a story",
    text: "Their favourite songs, the garden, the grandchildren. Tell us who they are, not just what they need.",
  },
  {
    hand: "palm",
    color: "sky",
    title: "Say hello first",
    text: "We introduce one visitor over a cup of tea. If it isn’t the right fit, we find someone else.",
  },
  {
    hand: "shake",
    color: "sand",
    title: "Keep the same face",
    text: "The person you chose is the one who comes back each week, on the day you agreed.",
  },
];

export function Steps() {
  return (
    <section id="next" className="next" aria-label="How it works">
      <ul className="cards">
        {steps.map((step) => (
          <HandCard key={step.title} {...step} />
        ))}
      </ul>
    </section>
  );
}
