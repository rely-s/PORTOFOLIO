import { projects, github } from "../../data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Media } from "../../components";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function find({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await find(props)).title };
}
export default async function Case(props: Props) {
  const p = await find(props);
  return (
    <section className="reading">
      <Link href="/work">
        <ArrowLeft />
        All work
      </Link>
      <h1 className="mt-10">{p.title}</h1>
      <p>{p.summary}</p>
      <small>
        {p.categories.join(" / ")}{" "}
        {p.tech.length > 0 && " — " + p.tech.join(", ")}
      </small>
      <figure className="my-10">
        <Media project={p} />
        {p.slug === "wise-wallet" && (
          <figcaption className="meta mt-2">
            AI-generated concept mockup with sample spending and savings data.
          </figcaption>
        )}
        {p.slug === "smart-bk" && (
          <figcaption className="meta mt-2">
            AI-generated concept mockup of the home screen and counseling schedule.
          </figcaption>
        )}
        {p.slug === "sumbar" && (
          <figcaption className="meta mt-2">
            Map study · District boundaries near Padang, West Sumatra
          </figcaption>
        )}
      </figure>
      <h2>Research question</h2>
      <p>{p.question}</p>
      {p.method && (
        <>
          <h2>Approach</h2>
          <p>{p.method}</p>
        </>
      )}
      {p.implementation && (
        <>
          <h2>Implementation</h2>
          <p>{p.implementation}</p>
        </>
      )}
      {p.repo && (
        <a className="primary" href={github + "/" + p.repo}>
          View repository <ArrowUpRight />
        </a>
      )}
    </section>
  );
}
