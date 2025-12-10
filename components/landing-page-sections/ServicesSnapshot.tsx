import { Code2, Palette, Cpu, TrendingUp, ArrowRight } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { servicesSnapshotData } from "../../app/mockJson/servicesSnapshotData";

// icon mapping
const ICONS = {
  Code2,
  Palette,
  Cpu,
  TrendingUp,
  ArrowRight
};

export function ServicesSnapshot() {
  return (
    <section className="py-15 px-4 md:px-6 border-t border-blue-500/10">
      <div className="max-w-6xl mx-auto">

        <SectionHeader
          subtitle={servicesSnapshotData.subtitle}
          title={servicesSnapshotData.title}
          titleHighlight={servicesSnapshotData.titleHighlight}
          description={servicesSnapshotData.description}
        />

        <div className="grid md:grid-cols-3 gap-6">
          {servicesSnapshotData.services.map((item, idx) => {
            const Icon = ICONS[item.icon];

            return (
              <div
                key={idx}
                className="group bg-slate-900/30 border border-blue-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-blue-500/40 hover:bg-slate-900/50 transition-all"
              >
                <div className="mb-6">
                  <div className="w-14 h-14 gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
