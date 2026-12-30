import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { NewsList } from "@/components/news-list";
import { NoticeBoard } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Latest notices, news and events at Kanyakumari Public School: Annual Day, Sports Day, celebrations and admissions 2027–28.",
  alternates: { canonical: canon("/news-events") },
};

export default function NewsPage() {
  return (
    <>
      <PageHero photo="yoga-drill" crumb="News & Events" eyebrow="Stay updated" title="News, notices and events" highlight="events" text="What's coming up at school, and what our students have been busy with." />
      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="container-x">
          <NewsList />
        </div>
      </section>
      <NoticeBoard />
    </>
  );
}
