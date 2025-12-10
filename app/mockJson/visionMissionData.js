export const visionMissionData = {
    section: {
        subtitle: "Our Vision & Mission",
        title: "Mission",
        titleHighlight: "Vision",
        description:
            "At Nuvate, our vision and mission are the cornerstones of everything we do."
    },

    items: [
        {
            id: "mission",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        fillRule="evenodd"
                        d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
            title: "Our Mission",
            highlight: "Mission",
            text: `To empower businesses and individuals by providing innovative solutions that drive growth,
      foster collaboration, and create lasting positive impact in the digital world.`,
            button: {
                text: "Learn More",
                type: "primary"
            },
            styles: {
                container: "p-12 flex flex-col justify-center glass",
                wrapStyle: {
                    borderRight: "none",
                    WebkitBorderBottomRightRadius: 0,
                    WebkitBorderTopRightRadius: 0,
                }
            }
        },

        {
            id: "vision",
            icon: (
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.343a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM15.657 14.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM11 17a1 1 0 102 0v-1a1 1 0 10-2 0v1zM5.343 15.657a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707zM2 10a1 1 0 011-1h1a1 1 0 110-2H3a1 1 0 01-1-1zM5.343 4.343a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414l-.707-.707z" />
                </svg>
            ),
            title: "Our Vision",
            highlight: "Vision",
            text: `A future where technology seamlessly integrates into every aspect of life, enabling
      people to achieve their full potential and build thriving communities globally.`,
            button: {
                text: "Discover More",
                type: "outline"
            },
            styles: {
                container: "bg-card p-12 flex flex-col justify-center",
                wrapStyle: {
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    borderLeft: "none",
                    WebkitBorderBottomLeftRadius: 0,
                    WebkitBorderTopLeftRadius: 0,
                }
            }
        }
    ]
};
