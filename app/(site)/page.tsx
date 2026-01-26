import { defineQuery } from "next-sanity";
import Image from "next/image";
import { client, urlForImage } from "@/sanity/client";
import News from "@/app/(site)/components/News";
import UpcomingConcerts from "@/app/(site)/components/UpcomingConcerts";
import Gallery from "@/app/(site)/components/Gallery";
import Videos from "@/app/(site)/components/Videos";

const HEADER_QUERY = defineQuery(`
  *[_type == "header"][0]{
    title,
    homeImage, 
  }
`);

export default async function Home() {
  const header = await client.fetch(HEADER_QUERY, {});

  return (
    <>
      <header>
        <h1 className="absolute bottom-4 left-4">{header.title}</h1>
        {header.homeImage && (
          <Image
            src={urlForImage(header.homeImage.image).url()}
            alt={header.title}
            width={1200}
            height={600}
            className="object-cover h-screen w-full"
          />
        )}
      </header>

      <main className="p-2 space-y-10 py-8 md:space-y-20 mx-auto max-w-4xl">
        <News />
        <UpcomingConcerts />
        <Videos />
        <Gallery />
      </main>
    </>
  );
}
