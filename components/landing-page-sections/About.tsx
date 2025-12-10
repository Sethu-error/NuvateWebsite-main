import { Lightbulb, Flame, Handshake } from "lucide-react"
import SectionHeader from "../SectionHeader"
import aboutData from "@/app/mockJson/about.json"

const ICONS = {
  Lightbulb,
  Flame,
  Handshake,
}

export function About() {
  return (
    <section className="py-15 px-6 relative overflow-hidden">
      {/* Background animations */}
      <div className="absolute inset-0 from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-20 animate-pulse" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header dynamic */}
        <SectionHeader 
          subtitle={aboutData.subtitle}
          title={aboutData.title}
          titleHighlight={aboutData.titleHighlight}
          description={aboutData.description}
        />

        {/* Cards dynamic */}
        <div className="grid md:grid-cols-3 gap-6 mb-5">
          {aboutData.cards.map((item, idx) => {
            const Icon = ICONS[item.icon]
            return (
              <div
                key={idx}
                className="group relative glass from-card/60 to-card/20 border border-accent/30 rounded-5xl p-8 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="absolute gradient-primary/50 inset-0 from-primary/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 w-15 h-15 rounded-2xl gradient-primary flex align-middle justify-center">
                    <Icon className="w-10 h-10 text-primary-500 mt-2" />
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                    {item.desc}
                  </p>
                </div>

                <div className="absolute bottom-3 left-[43%] w-0 h-1 gradient-primary from-primary to-blue-400 rounded-full group-hover:w-12 transition-all duration-500" />
              </div>
            )
          })}
        </div>

        {/* Footer Text Dynamic */}
        <div className="flex justify-center items-center flex-col text-center max-w-3xl mx-auto">
          <p className="text-gradient text-lg md:text-2xl font-600 tracking-wide">
            {aboutData.footerText}
          </p>
          <div className="w-20 h-1 gradient-primary from-primary mt-3 to-blue-400 rounded-full transition-all duration-500" />
        </div>
      </div>
    </section>
  )
}
