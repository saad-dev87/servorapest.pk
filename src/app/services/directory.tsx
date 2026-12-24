import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cities } from "../business";
import { locations } from "./locations";

export function Directory({ current }: { current?: string }) {
  return (
    <section className="wrap space" aria-label="Services by city">
      <p className="label">Services by city</p>
      <div className="grid md:grid-cols-2 gap-6">
        {cities.map((city) => (
          <div
            key={city}
            className="rounded-3xl border border-green-900/20 p-6 md:p-9"
          >
            <h2>{city}</h2>
            {locations
              .filter((page) => page.city === city && page.slug !== current)
              .map(({ slug, name }) => (
                <Link
                  key={slug}
                  className="flex items-center justify-between border-t border-green-900/15 py-4 font-bold hover:underline underline-offset-4"
                  href={"/services/" + slug}
                  aria-label={name + " in " + city}
                >
                  {name}
                  <ArrowUpRight size={20} />
                </Link>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}
