import SeriesRoot from "@/components/home/SeriesRoot";
import PageJsonLd from "@/components/seo/PageJsonLd";
import CoursesIntro from "@/components/courses/CoursesIntro";
import WhoTeaches from "@/components/courses/WhoTeaches";
import CourseList from "@/components/courses/CourseList";
import CompareTable from "@/components/courses/CompareTable";
import HowBuilt from "@/components/courses/HowBuilt";
import Expectations from "@/components/courses/Expectations";
import CourseOrder from "@/components/courses/CourseOrder";
import StudyHabits from "@/components/courses/StudyHabits";
import LearnerVoices from "@/components/courses/LearnerVoices";
import HowBuying from "@/components/courses/HowBuying";
import CoursesOrMentorship from "@/components/courses/CoursesOrMentorship";
import Faq from "@/components/home/sections/Faq";
import ClosingCta from "@/components/shared/ClosingCta";
import { courseFaqs } from "@/components/courses/data";

export default function CoursesPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd
        type="CollectionPage"
        path="/courses"
        name="Courses"
        description="Pick a practical business course in simple Marathi: start a business, plan it on one page, get customers, grow on LinkedIn. From ₹499. By Sagar Babar."
        list={["/courses/business-1.0", "/courses/sales-marketing", "/courses/business-canvas", "/courses/linkedin-growth", "/courses/ultimate-business-bundle"]}
        faqs={courseFaqs}
      />
      <main>
        <CoursesIntro />
        <WhoTeaches />
        <CourseList />
        <CompareTable />
        <HowBuilt />
        <Expectations />
        <CourseOrder />
        <StudyHabits />
        <LearnerVoices />
        <HowBuying />
        <CoursesOrMentorship />
        <section aria-label="Course questions" className="py-14 sm:py-20">
          <Faq items={courseFaqs} kicker="Before you buy" title="Course Questions" intro="Answers to what people ask most before they pick a course." />
        </section>
        <ClosingCta
          id="courses-cta-title"
          lead="Pick the one problem that costs you most."
          title="Start there this week."
          primary={{ label: "Start with Business 1.0", href: "/courses/business-1.0" }}
          secondary={{ label: "Get the bundle", href: "/courses/ultimate-business-bundle" }}
        />
      </main>
    </SeriesRoot>
  );
}
