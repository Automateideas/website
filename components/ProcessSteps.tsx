import Image from "next/image";

const steps = [
  {
    title: "Consultation & Needs Assessment",
    src: "/CO.svg",
    body: "We take time to understand your goals, pain points, and workflow before proposing anything.",
  },
  {
    title: "Custom Solution Design",
    src: "/CS.svg",
    body: "We craft a tailored automation strategy — no templates, no shortcuts — built for your exact business.",
  },
  {
    title: "Implementation & Integration",
    src: "/IN.svg",
    body: "We wire our solutions into your existing tools — Google Workspace, WhatsApp, and more.",
  },
];

/** The process in order, joined by a line: across on desktop, down on phones. */
export default function ProcessSteps() {
  return (
    <ol className="ps-list">
      {steps.map((step, i) => (
        <li key={step.title} className="ps-step">
          <span className="ps-num" aria-hidden="true">
            {i + 1}
          </span>
          <div className="ps-content">
            <Image
              src={step.src}
              alt=""
              width={600}
              height={400}
              className="ps-art"
            />
            <h3 className="ps-title">{step.title}</h3>
            <p className="ps-body">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
