import * as Icons from "lucide-react";
import SectionHeader from "../SectionHeader";
import { coreValuesData } from "../../app/mockJson/coreValuesData";

export function CoreValues() {
  return (
    <section id="values" className="py-15 px-4">
      <div className="mx-auto max-w-6xl">

        {/* Dynamic Header */}
        <SectionHeader
          subtitle={coreValuesData.section.subtitle}
          title={coreValuesData.section.title}
          titleHighlight={coreValuesData.section.titleHighlight}
          description={coreValuesData.section.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Dynamic Values */}
          {coreValuesData.values.map((v) => {
            const Icon = Icons[v.icon]; // <--- ICON DYNAMIC

            return (
              <div key={v.title} className="glass rounded-2xl p-8 h-full">

                {/* Icon */}
                <div className="gradient-primary w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {v.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400">
                  {v.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
