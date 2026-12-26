import Link from "next/link";
import { ArrowRight } from "lucide-react";
export const metadata = { title: "About" };
export default function About() {
  return (
    <>
      <section className="reading">
        <h1>I’m Rely Maryani.</h1>
        <p>
          I’m an Informatics student, software developer, and research
          assistant. I’m interested in how software can make local information
          easier to understand, whether it’s a map of West Sumatra or a
          collection of public complaints.
        </p>
        <h2>Education</h2>
        <p>
          Undergraduate studies in Informatics at Universitas Putra Indonesia
          YPTK Padang.
        </p>
        <h2>Research & development</h2>
        <p>
          My research interests include traffic monitoring at Sitinjau Lauik and
          forecasting frozen food sales. On the development side, my projects
          span mobile counseling, geospatial tools and retail data pipelines.
        </p>
        <h2>Tools in my projects</h2>
        <p>
          Languages — Python, Dart and SQL
          <br />
          Web and mobile — React, React Native and Expo
          <br />
          Data and mapping — PostgreSQL, PostGIS and MapLibre
        </p>
        <Link className="primary" href="/contact">
          Get in touch <ArrowRight />
        </Link>
      </section>
    </>
  );
}
