import Link from "next/link";
import { getDictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import NotFoundArt from "@/components/Front-Pages/NotFound/NotFoundArt";
import "@/components/Front-Pages/NotFound/notFound.css";

/* 404: drifting 4/0 field + one line of copy with a link home. not-found has no params, so English. */
export default async function NotFound() {
  const dict = await getDictionary("en");
  return (
    <FramerShell
      dict={dict}
      lang="en"
      hero={
        <section className="nf cy-keep" aria-labelledby="nf-title">
          <title>Page not found · Cystence</title>
          <meta name="robots" content="noindex" />
          <NotFoundArt />
          <p id="nf-title" className="nf-copy">
            <b>404,</b> Nothing here. You broke the internet. Or at least this page. Let&apos;s pretend this never happened and go{" "}
            <Link href="/en">back to something better.</Link>
          </p>
        </section>
      }
    />
  );
}
