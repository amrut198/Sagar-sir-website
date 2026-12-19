import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rishikesh Mane",
    role: "HR Consultancy",
    quote:
      "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth — this isn't just teaching, it's real guidance.",
    avatar: "/images/avatar-rishikesh.png",
    initials: null,
  },
  {
    name: "Rohan Deshmukh",
    role: "Digital Marketing Agency",
    quote:
      "The strategies shared in this course are practical and result-oriented. I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective. Highly recommended for anyone looking to grow their service business!",
    avatar: null,
    initials: "RD",
  },
  {
    name: "Datta Dhige",
    role: "Organic Vegetables · Chikhli, Buldhana",
    quote:
      "Sagar Sir's course is simple, practical, and easy to understand in Marathi. The real-life examples made everything clear, and applying this knowledge has directly benefited my business. Highly recommended!",
    avatar: "/images/avatar-datta.png",
    initials: null,
  },
  {
    name: "Vanita Kanade",
    role: "Home Food Business",
    quote:
      "Even with a Punjabi background, I found Sagar Sir's course detailed and easy to understand. It provided me clear mentorship and direction for growing my business. Heartfelt thanks!",
    avatar: "/images/avatar-vanita.png",
    initials: null,
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-[#eebc27] text-[#eebc27]" aria-hidden />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2e3a9e]">
          What learners are saying
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071a34] lg:text-4xl">
          Real Results. Real People.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4a5380]">
          Hear from the entrepreneurs who transformed their businesses through
          structured learning and real mentorship.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map(({ name, role, quote, avatar, initials }) => (
            <figure
              key={name}
              className="flex flex-col gap-5 rounded-2xl border border-[#071a34]/10 bg-[#fffdfa] p-6 shadow-[0_1px_2px_rgba(7,26,52,0.04),0_18px_40px_-14px_rgba(7,26,52,0.14)] lg:p-7"
            >
              <Stars />
              <blockquote className="text-[15px] leading-relaxed text-[#475467]">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                {avatar ? (
                  <Image
                    src={avatar}
                    alt=""
                    width={80}
                    height={80}
                    className="size-11 rounded-full object-cover ring-2 ring-white"
                  />
                ) : (
                  <span
                    className="grid size-11 place-items-center rounded-full bg-[#4353cf]/10 text-sm font-bold text-[#4353cf]"
                    aria-hidden
                  >
                    {initials}
                  </span>
                )}
                <div>
                  <p className="text-[15px] font-bold text-[#071a34]">{name}</p>
                  <p className="text-xs font-medium text-[#4a5380]">{role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
