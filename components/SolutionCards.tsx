import Image from "next/image";
import { BOOK_CALL_URL } from "@/lib/site-data";

interface Solution {
  title: string;
  image: { src: string; alt: string; width: number; height: number };
  items: { label: string; body: string }[];
}

const solutions: Solution[] = [
  {
    title: "Boost Communication with WhatsApp-Email Integration",
    image: {
      src: "/C1.svg",
      alt: "Enhancing customer engagement with WhatsApp: instant messaging, customer engagement, effective communication, timely responses, stronger relationships and improved customer service",
      width: 876,
      height: 900,
    },
    items: [
      {
        label: "Faster Responses",
        body: "Get instant mobile alerts for quicker replies.",
      },
      {
        label: "Better Team Collaboration",
        body: "Share files, images, and links for real-time teamwork.",
      },
      {
        label: "All-in-One Communication",
        body: "Track key messages in one place — no more lost info.",
      },
      {
        label: "Higher Engagement",
        body: "WhatsApp's casual style boosts open and inclusive chats.",
      },
    ],
  },
  {
    title: "Custom CRM Solutions Built Around Your Business",
    image: {
      src: "/C2.svg",
      alt: "Benefits of custom CRM solutions: tailored design, enhanced efficiency, improved customer relationships, goal alignment, process integration and better results",
      width: 780,
      height: 780,
    },
    items: [
      {
        label: "Tailored to Fit",
        body: "CRM features designed to match your unique workflows.",
      },
      {
        label: "Scalable Growth",
        body: "Adaptable systems that grow alongside your business.",
      },
      {
        label: "Better Customer Insights",
        body: "Track interactions, sales, and support in one place.",
      },
      {
        label: "Boost Productivity",
        body: "Automate tasks and streamline daily operations.",
      },
    ],
  },
  {
    title: "Empower Your Business with Tailored Automation Solutions",
    image: {
      src: "/C3.svg",
      alt: "Streamlining processes with automation: from manual intervention to automated operations by streamlining processes, optimizing resources and reducing labor costs",
      width: 792,
      height: 780,
    },
    items: [
      {
        label: "Cost Reduction",
        body: "Automation minimizes labor costs and reduces human error.",
      },
      {
        label: "Improved Productivity",
        body: "Free your team to focus on higher-value, strategic work.",
      },
      {
        label: "Data-Driven Decisions",
        body: "Analyze data quickly and inform smarter strategies.",
      },
      {
        label: "Enhanced Compliance",
        body: "Automated checks reduce risk of regulatory non-compliance.",
      },
    ],
  },
];

/** Every point is on the page: nothing here waits for a click. */
export default function SolutionCards() {
  return (
    <>
      <div className="sol-grid">
        {solutions.map((solution) => (
          <article key={solution.title} className="sol">
            <a
              className="sol-art"
              href={solution.image.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image {...solution.image} alt={solution.image.alt} />
              <span>Open full size</span>
            </a>
            <div>
              <h3 className="sol-title">{solution.title}</h3>
              <dl className="sol-points">
                {solution.items.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
      <div className="sol-cta">
        <p>Want this for your business? Let&apos;s talk about the possibilities.</p>
        <a
          className="btn-primary"
          href={BOOK_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a Free Call
        </a>
      </div>
    </>
  );
}
