import { github } from "../data";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <section className="reading">
      <h1>Let’s work together.</h1>
      <p>
        I’m interested in software development opportunities and applied
        research collaborations. For questions about a public project, open an
        issue in its GitHub repository.
      </p>
      <a className="primary" href={github}>
        GitHub · @rely-s <ArrowUpRight />
      </a>
    </section>
  );
}
