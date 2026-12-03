import React from "react";
import {
  HOME_H1,
  HOME_FAQ,
  HOME_GUIDE_SECTIONS,
} from "../../content/homepage-seo.mjs";

export function HomepageSeoSection() {
  return (
    <section
      className="mt-10 max-w-3xl mx-auto px-1 pb-8 text-gray-700 leading-relaxed"
      aria-label="Guide and frequently asked questions"
    >
      <h1 className="text-2xl md:text-[1.65rem] font-bold text-gray-900 mb-4">{HOME_H1}</h1>

      {HOME_GUIDE_SECTIONS.map((section) => (
        <span key={section.h2} className="block">
          <h2 className="text-xl font-bold text-gray-900 mt-7 mb-3">{section.h2}</h2>
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 48)} className="mb-4">
              {p}
            </p>
          ))}
          {section.h3Steps ? (
            <>
              <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">
                {section.h3Steps.title}
              </h3>
              <ol className="list-decimal list-outside ml-5 mb-4 space-y-2">
                {section.h3Steps.steps.map((step) => (
                  <li key={step.slice(0, 40)}>{step}</li>
                ))}
              </ol>
            </>
          ) : null}
          {section.h3List?.map((item) => (
            <span key={item.title} className="block">
              <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">{item.title}</h3>
              <p className="mb-4">{item.text}</p>
            </span>
          ))}
        </span>
      ))}

      <section aria-label="Frequently asked questions" className="mt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
        {HOME_FAQ.map((item) => (
          <div key={item.question} className="mb-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>
    </section>
  );
}