import { client } from "@/sanity/client";
import { Concert } from "@/types";
import { defineQuery } from "next-sanity";
import Link from "next/dist/client/link";

const today = new Date().toISOString().split("T")[0];

const UPCOMING_CONCERTS_QUERY = defineQuery(`
  *[_type == "concerts" && date >= "${today}"] | order(date asc) {
    _id,
    title,
    date,
    location,
    ticketsLink,
    image
  }
`);

const PREVIUS_CONCERTS_QUERY = defineQuery(`
  *[_type == "concerts" && date < "${today}"] | order(date desc) {
    _id,
    title,
    date,
    location
  }
`);

export default async function page() {
  const upcomingConcerts = await client.fetch<Concert[]>(
    UPCOMING_CONCERTS_QUERY,
  );
  const previousConcerts = await client.fetch<Concert[]>(
    PREVIUS_CONCERTS_QUERY,
  );

  return (
    <main className="px-2 sm:px-8 py-8 space-y-10 md:space-y-16">
      <h1>Concerts</h1>
      <br />
      <section>
        <h2>Upcoming Concerts</h2>
        <ul className="max-w-xl space-y-4">
          {upcomingConcerts.map((concert) => (
            <li key={concert._id} className="grid p-4 bg-foreground/10">
              <h3>{concert.title}</h3>
              <p>{new Date(concert.date).toLocaleDateString("no-NO")}</p>
              <p>{concert.location}</p>
              {concert.ticketsLink && (
                <Link
                  href={concert.ticketsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline"
                >
                  Tickets
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Previous Concerts</h2>
        <ul className="max-w-xl space-y-4">
          {previousConcerts.map((concert) => (
            <li key={concert._id} className="grid p-4 bg-foreground/10">
              <h3>{concert.title}</h3>
              <p>{new Date(concert.date).toLocaleDateString("no-NO")}</p>
              <p>{concert.location}</p>
              {concert.ticketsLink && (
                <Link
                  href={concert.ticketsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline"
                >
                  Tickets
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
