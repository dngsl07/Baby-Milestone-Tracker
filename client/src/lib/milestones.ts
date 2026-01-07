import { Milestone } from "@shared/schema";
import { Utensils, Moon, Footprints, MessageSquare, Smile, Baby, CupSoda, Zap, Target } from "lucide-react";

export interface MilestoneWithIcon extends Milestone {
  icon?: any;
}

export const milestones: MilestoneWithIcon[] = [
  // Feeding
  {
    id: "feed-1",
    category: "Feeding",
    title: "Starting Solids",
    ageRange: "4-6 months",
    icon: Utensils,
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
    icon: CupSoda,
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
    icon: Moon,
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
    icon: Zap,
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
    icon: Baby,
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
    icon: Target,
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
    icon: Smile,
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
  },
  // Added 9-12 Months Milestones
  {
    id: "feed-2b",
    category: "Feeding",
    title: "Finger Foods & Self-Feeding",
    ageRange: "9-12 months",
    icon: Utensils,
    description: "Your baby is developing the pincer grasp and can start picking up small pieces of soft food to feed themselves.",
    transitionGuide: {
      steps: [
        "Offer soft, small pieces of food they can pick up.",
        "Include a variety of textures to explore.",
        "Let them practice with a spoon even if messy."
      ],
      tips: [
        "Gagging is different from choking and helps them learn.",
        "Always supervise mealtimes closely."
      ]
    }
  },
  // Added 12-24 Months Milestones
  {
    id: "feed-3",
    category: "Feeding",
    title: "Transition to Family Foods",
    ageRange: "12-15 months",
    icon: Utensils,
    description: "Your toddler can now eat most of what the family eats, chopped into safe, bite-sized pieces.",
    transitionGuide: {
      steps: [
        "Include them in family meal times.",
        "Offer a wide variety of textures and flavors.",
        "Encourage self-feeding with a spoon and fork."
      ],
      tips: [
        "Avoid small, hard foods that are choking hazards.",
        "It's normal for appetite to fluctuate at this age."
      ]
    }
  },
  {
    id: "feed-3b",
    category: "Feeding",
    title: "Drinking from Open Cup",
    ageRange: "16-18 months",
    icon: CupSoda,
    description: "Your toddler is ready to start practicing with an open cup, building oral motor skills and independence.",
    transitionGuide: {
      steps: [
        "Start with small amounts of water in a small cup.",
        "Hold the cup with them initially to guide the tilt.",
        "Practice during bath time to reduce mess stress."
      ],
      tips: [
        "Spills are part of learning; use a splash mat.",
        "Straw cups are a good intermediate step if needed."
      ]
    }
  },
  {
    id: "feed-3c",
    category: "Feeding",
    title: "Growing Food Independence",
    ageRange: "18-24 months",
    icon: Utensils,
    description: "Your toddler wants to do everything themselves! This includes feeding, which can be messy but important for development.",
    transitionGuide: {
      steps: [
        "Let them use their own utensils even if slower.",
        "Offer foods that are easy to scoop or stab.",
        "Keep portions small and offer seconds if wanted."
      ],
      tips: [
        "Picky eating often peaks around this age; stay patient.",
        "Division of responsibility: you decide what, they decide how much."
      ]
    }
  },
  {
    id: "motor-3",
    category: "Motor",
    title: "First Steps & Walking",
    ageRange: "11-15 months",
    icon: Footprints,
    description: "Taking those first independent steps is a huge milestone! It marks the transition from baby to toddler.",
    transitionGuide: {
      steps: [
        "Create a safe, clear space for them to practice.",
        "Let them go barefoot indoors to help with balance.",
        "Offer your hands for support but let them lead."
      ],
      tips: [
        "Every child walks on their own timeline; some wait until 18 months.",
        "Time for some sturdy first shoes for outdoor adventures!"
      ]
    }
  },
  {
    id: "comm-2",
    category: "Communication",
    title: "First Words",
    ageRange: "12-18 months",
    icon: MessageSquare,
    description: "Your child is starting to use specific sounds to mean specific things. 'Mama' and 'Dada' usually lead the way!",
    transitionGuide: {
      steps: [
        "Repeat words clearly and often.",
        "Read books together every day.",
        "Point to objects and name them."
      ],
      tips: [
        "They understand much more than they can say yet.",
        "Animal sounds count as words too!"
      ]
    }
  },
  {
    id: "sleep-3",
    category: "Sleep",
    title: "One Nap Transition",
    ageRange: "14-18 months",
    icon: Moon,
    description: "Most toddlers move from two naps to one longer midday nap during this period.",
    transitionGuide: {
      steps: [
        "Slowly push the morning nap later by 15-30 mins every few days.",
        "Offer an early lunch before the new nap time.",
        "Temporary early bedtime helps prevent overtiredness."
      ],
      tips: [
        "The transition can take a few weeks to settle.",
        "Consistency with the new routine is key."
      ]
    }
  },
  {
    id: "motor-4",
    category: "Motor",
    title: "Running & Climbing",
    ageRange: "18-24 months",
    icon: Footprints,
    description: "Your toddler is becoming much more coordinated and energetic, eager to explore their physical limits.",
    transitionGuide: {
      steps: [
        "Provide safe opportunities for climbing (low steps, soft play).",
        "Play active games like 'chase' or 'kick the ball'.",
        "Encourage walking longer distances when out."
      ],
      tips: [
        "Baby-proofing needs a second look as they reach higher!",
        "Active play is great for burning off toddler energy."
      ]
    }
  },
  {
    id: "comm-3",
    category: "Communication",
    title: "Two-Word Phrases",
    ageRange: "20-24 months",
    icon: MessageSquare,
    description: "Starting to link words like 'more milk' or 'bye-bye doggy' shows significant language growth.",
    transitionGuide: {
      steps: [
        "Expand on their one-word labels (they say 'ball', you say 'big red ball').",
        "Ask simple 'yes/no' or 'this/that' questions.",
        "Continue daily reading and singing."
      ],
      tips: [
        "They are like little sponges now, repeating everything they hear!",
        "Don't worry about perfect pronunciation yet."
      ]
    }
  },
  // 24-36 Months Milestones
  {
    id: "feed-4",
    category: "Feeding",
    title: "Weaning from Bottle",
    ageRange: "24-30 months",
    icon: CupSoda,
    description: "Most children are ready to fully transition away from bottles to cups by this age.",
    transitionGuide: {
      steps: [
        "Replace daytime bottles with cups first.",
        "Offer milk in a fun, special cup.",
        "Gradually phase out the bedtime bottle last."
      ],
      tips: [
        "Be patient; this can be an emotional transition.",
        "Celebrate being a 'big kid' who drinks from a cup!"
      ]
    }
  },
  {
    id: "feed-5",
    category: "Feeding",
    title: "Using Utensils Independently",
    ageRange: "30-36 months",
    icon: Utensils,
    description: "Your child can now use a spoon and fork with increasing accuracy and less mess.",
    transitionGuide: {
      steps: [
        "Provide child-sized utensils that are easy to grip.",
        "Let them practice with thick foods like yogurt or mashed potatoes.",
        "Model proper utensil use at family meals."
      ],
      tips: [
        "Some mess is still normal; focus on progress, not perfection.",
        "Praise their efforts to encourage continued practice."
      ]
    }
  },
  {
    id: "sleep-4",
    category: "Sleep",
    title: "Transition to Toddler Bed",
    ageRange: "24-36 months",
    icon: Moon,
    description: "When your child starts climbing out of the crib or seems ready, it may be time for a toddler bed.",
    transitionGuide: {
      steps: [
        "Keep the bedtime routine consistent.",
        "Use a bed rail for safety initially.",
        "Place the mattress low or on the floor if falls are a concern."
      ],
      tips: [
        "Some children do better with a gradual transition using a mattress on the floor first.",
        "Expect some testing of boundaries; be patient and consistent."
      ]
    }
  },
  {
    id: "sleep-5",
    category: "Sleep",
    title: "Dropping the Last Nap",
    ageRange: "30-36 months",
    icon: Zap,
    description: "Some children begin to resist or skip their afternoon nap, showing readiness to transition to quiet time instead.",
    transitionGuide: {
      steps: [
        "Replace naptime with quiet time (books, puzzles) in a calm environment.",
        "Move bedtime earlier temporarily to prevent overtiredness.",
        "Watch for signs they still need a nap on busy days."
      ],
      tips: [
        "This transition can take months; some days they may still need to nap.",
        "Quiet time still provides rest even without sleep."
      ]
    }
  },
  {
    id: "motor-5",
    category: "Motor",
    title: "Jumping & Balancing",
    ageRange: "24-30 months",
    icon: Footprints,
    description: "Your toddler can now jump with both feet off the ground and is improving their balance.",
    transitionGuide: {
      steps: [
        "Encourage jumping games and dancing.",
        "Practice walking on low balance beams or lines on the ground.",
        "Try kicking and throwing balls for coordination."
      ],
      tips: [
        "Active play helps develop gross motor skills naturally.",
        "Outdoor play provides space for big movements."
      ]
    }
  },
  {
    id: "motor-6",
    category: "Motor",
    title: "Pedaling & Steering",
    ageRange: "30-36 months",
    icon: Target,
    description: "Many children can now ride a tricycle or balance bike, combining leg and arm coordination.",
    transitionGuide: {
      steps: [
        "Start with a balance bike to develop steering and balance.",
        "Progress to a tricycle when they show interest.",
        "Always use a helmet for safety."
      ],
      tips: [
        "Let them go at their own pace; some take longer to master pedaling.",
        "Flat, safe surfaces are best for practice."
      ]
    }
  },
  {
    id: "comm-4",
    category: "Communication",
    title: "Simple Sentences",
    ageRange: "24-30 months",
    icon: MessageSquare,
    description: "Your child is now forming 3-4 word sentences and can be understood by familiar adults most of the time.",
    transitionGuide: {
      steps: [
        "Encourage storytelling about their day.",
        "Ask 'what', 'where', and 'who' questions.",
        "Read books with more complex stories."
      ],
      tips: [
        "Repeat back what they say correctly without criticizing.",
        "Their vocabulary is growing rapidly; keep introducing new words."
      ]
    }
  },
  {
    id: "comm-5",
    category: "Communication",
    title: "Conversations & Questions",
    ageRange: "30-36 months",
    icon: MessageSquare,
    description: "Your child can now have simple back-and-forth conversations and loves asking 'why' questions.",
    transitionGuide: {
      steps: [
        "Engage in their questions; it builds curiosity and language.",
        "Practice turn-taking in conversations.",
        "Introduce concepts like colors, numbers, and shapes through play."
      ],
      tips: [
        "The 'why' phase can be exhausting but is a sign of healthy development!",
        "Strangers should be able to understand most of what they say now."
      ]
    }
  }
];
