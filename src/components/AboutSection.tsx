// import Section from "./Section";
// import { userDetails } from "../data/userDetails";
// import { useState } from "react";

// const AboutSection: React.FC = () => {
//   const [expanded, setExpanded] = useState(false);
//   return (
//     <Section id="about" title="About Me">
//       <div className="max-w-3xl mx-auto text-center text-gray-300 text-lg leading-relaxed">
//         <p className={`${expanded ? "" : "line-clamp-4"} ani`}>
//           {userDetails.about}
//         </p>
//         <button
//           onClick={() => setExpanded(!expanded)}
//           className="mt-2 text-blue-400 hover:text-blue-300 font-medium focus:outline-none"
//         >
//           {expanded ? "Show Less" : "Show More"}
//         </button>
//       </div>
//     </Section>
//   );
// };

// export default AboutSection;

import Section from "./Section";
import { userDetails } from "../data/userDetails";
import { useState, useRef, useEffect } from "react";

const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [height, setHeight] = useState<number | "auto">(0);

  const contentRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      setHeight(92); // initial collapsed height (≈ 4 lines)
      return; // ✅ skip scroll on first load
    }

    if (expanded) {
      // expanding
      setHeight(contentRef.current?.scrollHeight || 0);
      setTimeout(() => setHeight("auto"), 300); // after transition, allow auto
    } else {
      // collapsing
      setHeight(contentRef.current?.scrollHeight || 0);
      requestAnimationFrame(() => {
        setHeight(96); // collapsed height
      });

      // ✅ scroll smoothly back to paragraph
      textRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [expanded]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Section id="about" title="About Me">
      <div className="max-w-3xl mx-auto text-center text-gray-300 text-lg leading-relaxed">
        <div
          ref={contentRef}
          style={{ maxHeight: height === "auto" ? "none" : `${height}px` }}
          className="overflow-hidden transition-all duration-700 ease-in-out"
        >
          <p ref={textRef}>{userDetails.about}</p>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-blue-400 hover:text-blue-300 font-medium focus:outline-none"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      </div>
    </Section>
  );
};

export default AboutSection;
