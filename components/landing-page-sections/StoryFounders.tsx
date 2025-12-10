"use client";
import { useState } from "react";
import { storyFoundersData } from "../../app/mockJson/storyFoundersData";

export function StoryFounders() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="py-15 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Left Section */}
          <div className="space-y-6">
            
            {/* Badge + Title */}
            <div className="space-y-2">
              <p className="text-normal text-gradient text-sm font-medium tracking-wide">
                {storyFoundersData.badge}
              </p>

              <h2 className="text-4xl md:text-2xl font-bold text-white">
                {storyFoundersData.title}
              </h2>
            </div>

            {/* Always visible paragraph */}
            <p className="text-gray-300 text-lg leading-relaxed">
              {storyFoundersData.paragraphs.alwaysVisible}
            </p>

            {/* Hidden paragraphs */}
            {showMore &&
              storyFoundersData.paragraphs.hidden.map((para, i) => (
                <p key={i} className="text-gray-300 text-lg leading-relaxed">
                  {para}
                </p>
              ))}

            {/* Button */}
            <button
              onClick={() => setShowMore(!showMore)}
              className="gradient-primary hover:bg-blue-700 text-white px-8 py-2 rounded-md transition-all"
            >
              {showMore
                ? storyFoundersData.buttons.showLess
                : storyFoundersData.buttons.showMore}
            </button>
          </div>

          {/* Founder Note Box */}
          <div className="bg-slate-900/50 border border-blue-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">{storyFoundersData.founderNote.badge}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {storyFoundersData.founderNote.title}
                </h3>
              </div>

              <p className="text-gray-300 leading-relaxed">
                {storyFoundersData.founderNote.message}
              </p>

              <p className="text-gray-400 text-sm">
                {storyFoundersData.founderNote.author}
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
