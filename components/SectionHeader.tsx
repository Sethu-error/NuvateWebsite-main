import { Sparkles } from 'lucide-react'

interface SectionHeaderProps {
    subtitle: string;
    title: string;
    titleHighlight: string;
    description: string;
}

function SectionHeader({ subtitle, title, titleHighlight, description }: SectionHeaderProps) {
  return (
    <div>
              <div className="text-center mb-10">
        <div className="inline-flex items-center px-6 mb-5 rounded-full glass-stronger">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{subtitle}</span>
        </div>

        <h2 className="text-5xl md:text-6xl font-bold mb-0 leading-tight">
          {title}{" "}
          <span className="text-gradient from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {titleHighlight}
          </span>
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-0">
            {description}
        </p>
      </div>
    </div>
  )
}

export default SectionHeader
