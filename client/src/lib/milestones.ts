import { Milestone } from "@shared/schema";

export const milestones: Milestone[] = [
  // Feeding
  {
    id: "feed-1",
    category: "Feeding",
    title: "Starting Solids",
    ageRange: "4-6 months",
    description: "Your baby might be showing signs of readiness for solid foods, like sitting up with support and losing the tongue-thrust reflex.",
    transitionGuide: {
      steps: [
        "Start with iron-fortified single-grain cereals or pureed veggies.",
        "Offer 1-2 teaspoons once a day after a milk feed.",
        "Watch for allergic reactions and introduce one new food at a time."
      ],
      tips: [
        "Messiness is part of the learning process!",
        "Milk is still their primary source of nutrition."
      ]
    }
  },
  {
    id: "feed-2",
    category: "Feeding",
    title: "Transition to Sippy Cup",
    ageRange: "6-9 months",
    description: "Introducing a cup now helps with oral motor skills and prepares them for weaning from the bottle later.",
    transitionGuide: {
      steps: [
        "Offer water in a sippy cup with meals.",
        "Choose a cup with handles for easy gripping.",
        "Model drinking from a cup yourself."
      ],
      tips: [
        "Don't worry about spills; they are learning gravity too.",
        "Water intake is minimal at this stage; it's about practice."
      ]
    }
  },
  
  // Sleep
  {
    id: "sleep-1",
    category: "Sleep",
    title: "Regression & Awareness",
    ageRange: "3-4 months",
    description: "Sleep cycles are maturing, which might mean more frequent wakings. It's temporary and a sign of brain development.",
    transitionGuide: {
      steps: [
        "Establish a calming bedtime routine (bath, book, bed).",
        "Try to put baby down drowsy but awake.",
        "Keep night interactions boring and dark."
      ],
      tips: [
        "This phase usually lasts 2-4 weeks.",
        "You're doing a great job; this is exhausting but normal."
      ]
    }
  },
  {
    id: "sleep-2",
    category: "Sleep",
    title: "Dropping the Third Nap",
    ageRange: "7-9 months",
    description: "Your baby might start resisting the late afternoon nap or staying awake longer between sleeps.",
    transitionGuide: {
      steps: [
        "Gradually stretch wake windows by 15 minutes.",
        "Move bedtime slightly earlier to prevent overtiredness.",
        "Aim for two solid naps (morning and early afternoon)."
      ],
      tips: [
        "Watch for sleepy cues rather than just the clock.",
        "Consistency is key during transitions."
      ]
    }
  },

  // Motor
  {
    id: "motor-1",
    category: "Motor",
    title: "Rolling Over",
    ageRange: "4-6 months",
    description: "Babies typically learn to roll from tummy to back first, then back to tummy. It opens up a whole new world for them!",
    transitionGuide: {
      steps: [
        "Provide plenty of supervised tummy time.",
        "Place toys just out of reach to encourage reaching and twisting.",
        "Celebrate their efforts!"
      ],
      tips: [
        "Safety first: never leave baby unattended on high surfaces.",
        "Sleep sacks are safer than swaddles once rolling starts."
      ]
    }
  },
  {
    id: "motor-2",
    category: "Motor",
    title: "Sitting Up",
    ageRange: "6-8 months",
    description: "Developing the core strength to sit independently changes their perspective and how they play.",
    transitionGuide: {
      steps: [
        "Prop baby up with pillows for support initially.",
        "Play games sitting on the floor between your legs.",
        "Place toys between their legs to encourage a tripod sit."
      ],
      tips: [
        "Tumbles happen; use a soft mat or rug.",
        "Sitting helps with solid food feeding too!"
      ]
    }
  },

  // Communication
  {
    id: "comm-1",
    category: "Communication",
    title: "Social Smiling & Cooing",
    ageRange: "2-4 months",
    description: "Those first real smiles are heartwarming! They are learning that their expressions get a reaction from you.",
    transitionGuide: {
      steps: [
        "Talk, sing, and make eye contact often.",
        "Narrate your day to them ('Now we are changing a diaper').",
        "Mimic their sounds back to them."
      ],
      tips: [
        "Face-to-face time is the best toy at this age.",
        "Overstimulation is real; watch for looking away."
      ]
    }
  }
];
