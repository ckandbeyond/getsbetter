export interface Superpower {
  id: string
  animal: string
  animalEmoji: string
  superpower: string
  caregiver: string
  description: string
  accentColor: string
  accentBg: string
}

export const superpowers: Superpower[] = [
  {
    id: 'axolotl',
    animal: 'Axolotl',
    animalEmoji: '',
    superpower: 'Regeneration',
    caregiver: 'The Healer',
    description: 'Just like the axolotl regrows its limbs, you have the incredible power to heal — your body and your spirit grow stronger every single day.',
    accentColor: '#2B8A8A',
    accentBg: '#E0F5F5',
  },
  {
    id: 'chameleon',
    animal: 'Chameleon',
    animalEmoji: '',
    superpower: 'Adaptation',
    caregiver: 'The Protector',
    description: 'Like a chameleon blending into new surroundings, you adapt to every challenge with courage and creativity.',
    accentColor: '#5A9E6F',
    accentBg: '#E5F5E0',
  },
  {
    id: 'firefly',
    animal: 'Firefly',
    animalEmoji: '',
    superpower: 'Inner Light',
    caregiver: 'The Guide',
    description: 'Even the smallest firefly lights up the darkest night. Your inner light shines bright and shows others the way.',
    accentColor: '#D4A035',
    accentBg: '#FFF5E0',
  },
  {
    id: 'starfish',
    animal: 'Starfish',
    animalEmoji: '',
    superpower: 'Resilience',
    caregiver: 'The Nurturer',
    description: 'A starfish can grow back what it loses and become whole again. You too have the strength to rebuild and become even more wonderful.',
    accentColor: '#E8836B',
    accentBg: '#FFE5E0',
  },
  {
    id: 'butterfly',
    animal: 'Butterfly',
    animalEmoji: '',
    superpower: 'Transformation',
    caregiver: 'The Encourager',
    description: 'From caterpillar to butterfly — the most beautiful transformations take time. Your journey is making you extraordinary.',
    accentColor: '#9B6EB7',
    accentBg: '#F0E5F5',
  },
  {
    id: 'bear',
    animal: 'Bear',
    animalEmoji: '',
    superpower: 'Strength',
    caregiver: 'The Comforter',
    description: 'Like a bear, you carry a quiet, steady strength inside you. When things feel hard, remember: you are stronger than you know.',
    accentColor: '#8B6F4E',
    accentBg: '#F5EDE0',
  },
  {
    id: 'dolphin',
    animal: 'Dolphin',
    animalEmoji: '',
    superpower: 'Joy',
    caregiver: 'The Cheerleader',
    description: 'Dolphins play, splash, and find joy in every wave. No matter what, you can always find reasons to smile and be happy.',
    accentColor: '#4A7FBF',
    accentBg: '#E0ECF5',
  },
]
