import data from "@/app/mockJson/homepage.json"

import { Hero } from '@/components/Hero'
import { About } from '@/components/landing-page-sections/About'
import { VisionMission } from '@/components/landing-page-sections/VisionMission'
import { CoreValues } from '@/components/landing-page-sections/CoreValues'
import { StoryFounders } from '@/components/landing-page-sections/StoryFounders'
import { ServicesSnapshot } from '@/components/landing-page-sections/ServicesSnapshot'
import { Testimonials } from '@/components/Testimonials'
import { ContactCTA } from '@/components/ContactCTA'

export default function HomePage() {
  const why = data.whyChooseUs;

  return (
    <>
      <Hero />
      <About />
      <VisionMission />
      <CoreValues />
      <StoryFounders />
      <ServicesSnapshot />
      <Testimonials />
      <ContactCTA />

      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          
          {/* Dynamic Title */}
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold">
              {why.title.split(" ")[0]}{" "}
              <span className="text-gradient">{why.title.split(" ")[2]}</span>
            </h2>
          </div>

          {/* Dynamic Points */}
          <div className="glass rounded-2xl p-8 md:p-12">
            <ul className="space-y-4 max-w-3xl mx-auto">
              {why.points.map((item, index) => (
                <li key={index} className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">{item.title}:</span> {item.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
