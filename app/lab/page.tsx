import { Notes } from "../components";
export const metadata = { title: "Research lab" };
export default function Lab() {
  return (
    <section>
      <h1>Research lab</h1>
      <p className="mt-5 mb-16">
        Open questions and methods from my work in applied AI, field research
        and forecasting.
      </p>
      <Notes />
    </section>
  );
}
