import SeriesRoot from "@/components/home/SeriesRoot";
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
import CoursesCta from "@/components/courses/CoursesCta";
import { courseFaqs } from "@/components/courses/data";

export default function CoursesPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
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
        <CoursesCta />
      </main>
    </SeriesRoot>
  );
}
