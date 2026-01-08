import { client, urlForImage } from "@/sanity/client";
import { Release } from "@/types";
import Image from "next/image";
import { defineQuery } from "next-sanity";
import Link from "next/link";

const ALBUM_QUERY = defineQuery(`
  *[_type == "albums"] | order(releaseDate desc){
    _id,
    title,
    coverArt,
    releaseDate,
    spotifyLink,
    trackList,
    personnel,
    description
  }
`);

const SINGLE_QUERY = defineQuery(`
  *[_type == "Singles"] | order(releaseDate desc){
    _id,
    title,
    coverArt,
    spotifyLink,
    releaseDate,
  }
`);

export default async function page() {
  const albums = await client.fetch<Release[]>(ALBUM_QUERY);
  const singles = await client.fetch<Release[]>(SINGLE_QUERY);

  return (
    <main className="px-2 sm:px-8 py-8 space-y-10 md:space-y-16">
      <h1>Music</h1>
      <br />
      <section>
        <h2>Albums</h2>
        <ul className="flex flex-wrap gap-6">
          {albums.map((album) => (
            <li key={album._id}>
              <Link
                href={album.spotifyLink || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <h3>{album.title}</h3>
                <Image
                  src={urlForImage(album.coverArt).url()}
                  alt={album.title || "Album Cover"}
                  width={500}
                  height={500}
                  className="w-sm lg:w-md group-hover:opacity-80 transition"
                />
              </Link>
              <p className="text-gray-400">
                Released:{" "}
                {new Date(album.releaseDate).toLocaleDateString("no-NO")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Singles</h2>
        <ul className="flex flex-wrap gap-6">
          {singles.map((single) => (
            <li key={single._id}>
              <Link
                href={single.spotifyLink || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <h3>{single.title}</h3>
                <Image
                  src={urlForImage(single.coverArt).url()}
                  alt={single.title || "Single Cover"}
                  width={400}
                  height={400}
                  className="sm:max-w-xs group-hover:opacity-80 transition"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
