import SectionWrapper from '../shared/SectionWrapper'
import ScrollReveal from '../shared/ScrollReveal'
import SuperpowerCard from './SuperpowerCard'
import { superpowers } from '../../data/superpowers'

export default function Superpowers() {
  return (
    <SectionWrapper id="superpowers" alt>
      <ScrollReveal>
        <div className="text-center">
          <h2 className="font-serif text-4xl font-bold text-terracotta">
            Seven Superpowers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-charcoal/70">
            Every animal in the book carries a special superpower — just like every
            child who has faced a challenge carries one too.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {superpowers.map((sp, i) => (
          <ScrollReveal key={sp.id} className={`delay-[${i * 100}ms]`}>
            <SuperpowerCard superpower={sp} />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  )
}
