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
    id: 'snake',
    animal: 'Snake',
    animalEmoji: '🐍',
    superpower: 'Body Conditioning',
    caregiver: 'The Strengthener',
    description: 'Like a snake that sheds its old skin to reveal a stronger one underneath, your body knows how to grow tougher and more resilient with every challenge it faces.',
    accentColor: '#5A7A5A',
    accentBg: '#E5F0E5',
  },
  {
    id: 'orangutan',
    animal: 'Orangutan',
    animalEmoji: '🦧',
    superpower: 'Gentle Curiosity',
    caregiver: 'The Explorer',
    description: 'Orangutans explore the world with wonder and gentle hands, always curious, always learning. Your questions and curiosity make you braver than you know.',
    accentColor: '#B86B3A',
    accentBg: '#F5E8DC',
  },
  {
    id: 'peacock',
    animal: 'Peacock',
    animalEmoji: '🦚',
    superpower: 'Speedy Healing',
    caregiver: 'The Healer',
    description: 'A peacock spreads its feathers wide and shows the world its true colours. Your healing journey reveals a beauty that shines from the inside out.',
    accentColor: '#2B7A8A',
    accentBg: '#E0F2F5',
  },
  {
    id: 'turtle',
    animal: 'Turtle',
    animalEmoji: '🐢',
    superpower: 'Clever Creativity',
    caregiver: 'The Inventor',
    description: 'Turtles carry their home on their back and find clever ways to navigate the world. Your imagination and creativity turn every obstacle into an adventure.',
    accentColor: '#5A8A5A',
    accentBg: '#E5F2E5',
  },
  {
    id: 'lion',
    animal: 'Lion',
    animalEmoji: '🦁',
    superpower: 'Mind Magic',
    caregiver: 'The Visionary',
    description: 'A lion leads with confidence and courage, seeing possibilities where others see fear. Your mind is powerful — it can imagine, dream, and create a world full of wonder.',
    accentColor: '#D4A035',
    accentBg: '#FFF5E0',
  },
  {
    id: 'fox',
    animal: 'Fox',
    animalEmoji: '🦊',
    superpower: 'Trusted Acceptance',
    caregiver: 'The Comforter',
    description: 'A fox trusts its instincts and finds warmth in its den. You are safe, you are accepted, and you are loved exactly as you are.',
    accentColor: '#C45D3E',
    accentBg: '#FFE8E0',
  },
  {
    id: 'elephant',
    animal: 'Elephant',
    animalEmoji: '🐘',
    superpower: 'Unconditional Love',
    caregiver: 'The Guardian',
    description: 'Elephants never forget the ones they love and protect their family with gentle strength. The love that surrounds you is powerful, endless, and unconditional.',
    accentColor: '#7B6B8A',
    accentBg: '#F0EAF5',
  },
]
