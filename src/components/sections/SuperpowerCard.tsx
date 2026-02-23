import type { Superpower } from '../../data/superpowers'

interface SuperpowerCardProps {
  superpower: Superpower
}

export default function SuperpowerCard({ superpower }: SuperpowerCardProps) {
  return (
    <div className="card-hover group perspective-[800px]" tabIndex={0}>
      <div className="card-inner relative h-72">
        {/* Front */}
        <div
          className="card-front absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-6 shadow-md transition-shadow group-hover:shadow-xl"
          style={{ backgroundColor: superpower.accentBg }}
        >
          <span className="text-5xl">{superpower.animalEmoji}</span>
          <h3
            className="mt-4 font-serif text-xl font-bold"
            style={{ color: superpower.accentColor }}
          >
            {superpower.animal}
          </h3>
          <p
            className="mt-1 font-hand text-lg"
            style={{ color: superpower.accentColor }}
          >
            {superpower.superpower}
          </p>
          <span className="mt-3 rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-charcoal/60">
            {superpower.caregiver}
          </span>
        </div>

        {/* Back */}
        <div
          className="card-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-6 text-center shadow-md"
          style={{
            backgroundColor: superpower.accentColor,
            color: 'white',
          }}
        >
          <span className="text-3xl">{superpower.animalEmoji}</span>
          <h3 className="mt-3 font-serif text-lg font-bold">
            {superpower.superpower}
          </h3>
          <p className="mt-3 text-sm leading-relaxed opacity-90">
            {superpower.description}
          </p>
        </div>
      </div>
    </div>
  )
}
