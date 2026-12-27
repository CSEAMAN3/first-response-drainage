"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import type { FaqItem } from "../../types";

interface SharedFaqAccordionProps {
  faqs: FaqItem[];
  className?: string;
}

export default function SharedFaqAccordion({
  faqs,
  className = "",
}: SharedFaqAccordionProps) {
  const accordionId = useId();
  const shouldReduceMotion = useReducedMotion();

  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const toggleQuestion = (id: number) => {
    setOpenQuestion((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`max-w-225 mx-auto mb-12 ${className}`}>
      {faqs.map((question) => {
        const isOpen = openQuestion === question.id;
        const questionId = `${accordionId}-${question.id}-question`;
        const contentId = `${accordionId}-${question.id}-content`;

        return (
          <div
            key={question.id}
            className="border-b border-fr-primary pb-4 mb-4"
          >
            <h3>
              <button
                type="button"
                id={questionId}
                onClick={() => toggleQuestion(question.id)}
                aria-expanded={isOpen}
                aria-controls={contentId}
                className="group flex justify-between items-center gap-4 w-full text-left font-semibold text-lg min-h-11 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-primary"
              >
                <span className="text-fr-primary group-hover:text-fr-primary-dark text-pretty tracking-tight">
                  {question.question}
                </span>

                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.2,
                  }}
                  className="text-fr-primary group-hover:text-fr-primary-dark shrink-0"
                >
                  <FaChevronDown size={20} />
                </motion.span>
              </button>
            </h3>

            <motion.div
              id={contentId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              initial={false}
              animate={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden text-fr-primary-dark text-base"
            >
              <p className="py-2">{question.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
