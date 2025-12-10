import SectionHeader from "../SectionHeader";
import { visionMissionData } from "@/app/mockJson/visionMissionData";

export function VisionMission() {
  return (
    <section id="vision" className="py-15 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          subtitle={visionMissionData.section.subtitle}
          title={visionMissionData.section.title}
          titleHighlight={visionMissionData.section.titleHighlight}
          description={visionMissionData.section.description}
        />

        <section className="bg-secondary/50 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[350px]">

            {visionMissionData.items.map((item) => (
              <div
                key={item.id}
                className={item.styles.container}
                style={item.styles.wrapStyle}
              >
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-lg gradient-primary text-white flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                </div>

                <h2 className="text-4xl font-bold mb-4">
                  {item.title.split(" ")[0]}{" "}
                  <span className="text-gradient">{item.highlight}</span>
                </h2>

                <p className="text-lg leading-relaxed mb-6 opacity-90">
                  {item.text}
                </p>

                {item.button.type === "primary" ? (
                  <button className="w-fit px-4 py-2 rounded-md bg-white text-white hover:bg-white/90 gradient-primary">
                    {item.button.text}
                  </button>
                ) : (
                  <button className="w-fit border border-primary text-primary hover:bg-primary/10 px-4 py-2 rounded-md">
                    {item.button.text}
                  </button>
                )}
              </div>
            ))}

          </div>
        </section>
      </div>
    </section>
  );
}
