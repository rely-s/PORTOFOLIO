import Link from "next/link";
import Parallax from "./parallax";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, github } from "./data";
import { Card, Notes } from "./components";
export default function Home() {
  return (
    <>
      <Parallax />
      <section className="hero">
        <div>
          <h1>
            Hi, I’m Rely.
            <br />I build with
            <br />
            <span>purpose.</span>
          </h1>
          <p>
            I’m Rely Maryani, an Informatics student, software developer, and
            research assistant exploring AI and data analytics.
          </p>
          <div className="actions">
            <Link href="/work" className="primary">
              Explore my work <ArrowRight />
            </Link>
            <a href={github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="plate">
          <Link className="map-link" href="/work/sumbar">
            <div className="map-stack">
              <Image
                priority
                src={process.env.NEXT_PUBLIC_BASE_PATH + "/map-base.svg"}
                alt=""
                width={640}
                height={480}
              />
              <Image
                priority
                src={process.env.NEXT_PUBLIC_BASE_PATH + "/map-grid.svg"}
                alt=""
                width={640}
                height={480}
              />
              <Image
                priority
                src={process.env.NEXT_PUBLIC_BASE_PATH + "/layers.svg"}
                alt="Exploded map study showing district boundaries around Padang over a grid and an illustrative mesh"
                width={640}
                height={480}
              />
            </div>
          </Link>
          <div className="map-caption">
            <Link href="/work/sumbar" className="meta">
              West Sumatra GIS <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
      <section>
        <div className="heading">
          <h2>Selected work</h2>
          <Link href="/work">
            View all work <ArrowRight />
          </Link>
        </div>
        <Card project={projects[0]} feature />
        <div className="cards">
          {projects.slice(1, 3).map((p) => (
            <Card key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <section>
        <div className="heading">
          <h2>Research lab</h2>
          <Link href="/lab">
            All notes <ArrowRight />
          </Link>
        </div>
        <Notes limit={2} />
      </section>
      <section className="split">
        <h2>About me</h2>
        <div>
          <p>
            I study Informatics at Universitas Putra Indonesia YPTK Padang. My
            work spans mobile apps, software development and applied research,
            from mapping local hazards to studying how people describe public
            services.
          </p>
          <Link href="/about">
            More about me <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="split">
        <h2>Let’s work together.</h2>
        <Link href="/contact" className="primary">
          Get in touch <ArrowUpRight />
        </Link>
      </section>
    </>
  );
}
