import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, ImageIcon } from "lucide-react";
import { type Project, projects } from "./data";
export function Media({ project: p }: { project: Project }) {
  return p.cover ? (
    <Image
      className="w-full h-auto"
      data-fit={p.slug === "ai-face" ? "contain" : undefined}
      src={process.env.NEXT_PUBLIC_BASE_PATH + p.cover}
      width={p.coverSize?.[0] ?? 640}
      height={p.coverSize?.[1] ?? 400}
      alt={p.alt!}
    />
  ) : (
    <div className="placeholder meta">
      <ImageIcon size={18} />
      Project preview unavailable
    </div>
  );
}
export function Card({
  project: p,
  feature = false,
}: {
  project: Project;
  feature?: boolean;
}) {
  return (
    <Link
      href={"/work/" + p.slug}
      className={feature ? "card feature" : "card"}
    >
      {feature ? (
        <div className="feature-map">
          <Media project={p} />
        </div>
      ) : (
        <Media project={p} />
      )}
      <div>
        <small>{p.categories.join(" / ")}</small>
        <h3>
          {p.title} <ArrowUpRight />
        </h3>
        <p>{p.summary}</p>
        {feature && (
          <span className="action">
            View project <ArrowRight />
          </span>
        )}
      </div>
    </Link>
  );
}
export function Notes({ limit }: { limit?: number }) {
  return (
    <div>
      {projects
        .filter((p) => p.categories.includes("Research"))
        .slice(0, limit)
        .map((p) => (
          <Link className="row" href={"/work/" + p.slug} key={p.slug}>
            <div>
              <h3>{p.title}</h3>
              <small>{p.tech.join(" / ") || "Field research"}</small>
            </div>
            <div>
              <p>{p.question}</p>
              {!limit && p.method && <p className="mt-4">{p.method}</p>}
            </div>
            <ArrowUpRight />
          </Link>
        ))}
    </div>
  );
}
