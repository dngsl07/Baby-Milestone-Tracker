export interface Citation {
  id: string;
  authors: string;
  year: number;
  title: string;
  source: string;
  url: string;
}

export interface MilestoneConcern {
  id: string;
  category: "Feeding" | "Sleep" | "Motor" | "Communication";
  milestoneIds: string[];
  title: string;
  summary: string;
  solutions: string[];
  citationIds: string[];
}

export const citations: Record<string, Citation> = {
  fewtrell2017: {
    id: "fewtrell2017",
    authors: "Fewtrell M, et al.",
    year: 2017,
    title: "Complementary Feeding: A Position Paper by ESPGHAN",
    source: "Journal of Pediatric Gastroenterology and Nutrition",
    url: "https://journals.lww.com/jpgn/fulltext/2017/01000/complementary_feeding__a_position_paper_by_the.21.aspx"
  },
  bergmeier2014: {
    id: "bergmeier2014",
    authors: "Bergmeier H, et al.",
    year: 2014,
    title: "A systematic review of the association between feeding practices and child weight",
    source: "Appetite",
    url: "https://pubmed.ncbi.nlm.nih.gov/25149199/"
  },
  daniels2015: {
    id: "daniels2015",
    authors: "Daniels L, et al.",
    year: 2015,
    title: "The NOURISH randomised controlled trial: outcomes at 3.5 years of age",
    source: "Maternal & Child Nutrition",
    url: "https://pubmed.ncbi.nlm.nih.gov/25850574/"
  },
  mindell2015: {
    id: "mindell2015",
    authors: "Mindell JA, et al.",
    year: 2015,
    title: "Bedtime routines for young children: A dose-dependent association with sleep outcomes",
    source: "Sleep",
    url: "https://pubmed.ncbi.nlm.nih.gov/25325483/"
  },
  sadeh2010: {
    id: "sadeh2010",
    authors: "Sadeh A, et al.",
    year: 2010,
    title: "Infant sleep and parental sleep-related cognitions",
    source: "Journal of Family Psychology",
    url: "https://pubmed.ncbi.nlm.nih.gov/20545398/"
  },
  gradisar2016: {
    id: "gradisar2016",
    authors: "Gradisar M, et al.",
    year: 2016,
    title: "Behavioral Interventions for Infant Sleep Problems",
    source: "Pediatrics",
    url: "https://publications.aap.org/pediatrics/article/137/6/e20151486/52403/"
  },
  hewitt2017: {
    id: "hewitt2017",
    authors: "Hewitt L, et al.",
    year: 2017,
    title: "Tummy time and infant health outcomes: a systematic review",
    source: "BMC Pediatrics",
    url: "https://bmcpediatr.biomedcentral.com/articles/10.1186/s12887-017-0829-3"
  },
  libertus2013: {
    id: "libertus2013",
    authors: "Libertus K, Landa RJ",
    year: 2013,
    title: "The Early Motor Questionnaire (EMQ): A parental report measure",
    source: "Frontiers in Psychology",
    url: "https://www.frontiersin.org/articles/10.3389/fpsyg.2013.00619/full"
  },
  kuo2008: {
    id: "kuo2008",
    authors: "Kuo YL, et al.",
    year: 2008,
    title: "Influence of awake-time positioning on motor development",
    source: "Journal of Developmental & Behavioral Pediatrics",
    url: "https://pubmed.ncbi.nlm.nih.gov/18714203/"
  },
  zauche2016: {
    id: "zauche2016",
    authors: "Zauche LH, et al.",
    year: 2016,
    title: "Influence of language nutrition on children's language and cognitive development",
    source: "Developmental Review",
    url: "https://pubmed.ncbi.nlm.nih.gov/27746607/"
  },
  tamislemonda2001: {
    id: "tamislemonda2001",
    authors: "Tamis-LeMonda CS, et al.",
    year: 2001,
    title: "Maternal responsiveness and children's achievement of language milestones",
    source: "Child Development",
    url: "https://pubmed.ncbi.nlm.nih.gov/11280462/"
  },
  weisleder2013: {
    id: "weisleder2013",
    authors: "Weisleder A, Fernald A",
    year: 2013,
    title: "Talking to Children Matters: Early Language Experience Strengthens Processing",
    source: "Psychological Science",
    url: "https://pubmed.ncbi.nlm.nih.gov/24085562/"
  }
};

export const concerns: MilestoneConcern[] = [
  {
    id: "feeding-1",
    category: "Feeding",
    milestoneIds: ["feed-1", "feed-3"],
    title: "My baby seems like a picky eater",
    summary: "Many parents worry when their baby refuses new foods or only accepts certain textures. This is very common and usually temporary.",
    solutions: [
      "Offer new foods 10-15 times before concluding baby doesn't like them - repeated exposure increases acceptance",
      "Use responsive feeding: follow baby's hunger and fullness cues rather than pressuring them to eat",
      "Model eating the same foods - babies learn from watching caregivers"
    ],
    citationIds: ["bergmeier2014", "daniels2015"]
  },
  {
    id: "feeding-2",
    category: "Feeding",
    milestoneIds: ["feed-1"],
    title: "When should I introduce solid foods?",
    summary: "There's often confusion about the right time to start complementary foods and which foods to introduce first.",
    solutions: [
      "Begin complementary foods around 6 months, but not before 4 months - developmental readiness varies",
      "Introduce iron-rich foods early as iron stores from birth begin depleting around 6 months",
      "There's no required order for introducing foods - variety is more important than sequence"
    ],
    citationIds: ["fewtrell2017"]
  },
  {
    id: "feeding-3",
    category: "Feeding",
    milestoneIds: ["feed-2", "feed-3b"],
    title: "My baby won't drink from a cup",
    summary: "Transitioning from bottle to cup can be challenging. Some babies take longer to accept new drinking methods.",
    solutions: [
      "Try different cup styles - some babies prefer straw cups, others prefer open cups",
      "Offer the cup at mealtimes when baby is hungry but not frustrated",
      "Let baby play with an empty cup to get familiar with it first"
    ],
    citationIds: ["fewtrell2017"]
  },
  {
    id: "feeding-6",
    category: "Feeding",
    milestoneIds: ["feed-2b"],
    title: "My baby gags on finger foods",
    summary: "Gagging is a normal protective reflex that helps babies learn to manage food textures. It's different from choking.",
    solutions: [
      "Start with soft, dissolvable foods like puffs or well-cooked vegetables",
      "Keep pieces small and appropriately sized for their development",
      "Stay calm when gagging occurs - your reaction affects theirs"
    ],
    citationIds: ["fewtrell2017", "daniels2015"]
  },
  {
    id: "feeding-7",
    category: "Feeding",
    milestoneIds: ["feed-3c"],
    title: "My toddler only wants to eat the same foods",
    summary: "Food jags (eating only specific foods) are very common in toddlers and usually temporary.",
    solutions: [
      "Continue offering variety without pressure to eat",
      "Serve preferred foods alongside new options",
      "Involve them in food preparation to increase interest"
    ],
    citationIds: ["bergmeier2014", "daniels2015"]
  },
  {
    id: "feeding-4",
    category: "Feeding",
    milestoneIds: ["feed-4"],
    title: "My toddler won't give up the bottle",
    summary: "Many toddlers develop a strong attachment to their bottle, especially at bedtime.",
    solutions: [
      "Gradually dilute bedtime bottle milk with water over 1-2 weeks",
      "Replace bottle with a special 'big kid' cup they helped choose",
      "Offer extra comfort and cuddles during the transition period"
    ],
    citationIds: ["daniels2015"]
  },
  {
    id: "feeding-5",
    category: "Feeding",
    milestoneIds: ["feed-5"],
    title: "My toddler makes a huge mess when eating",
    summary: "Messy eating is a normal part of developing self-feeding skills and exploring food textures.",
    solutions: [
      "Use a large bib or smock and place a mat under the high chair",
      "Offer small portions to reduce waste and mess",
      "Let them practice with thicker, stickier foods that stay on utensils better"
    ],
    citationIds: ["bergmeier2014"]
  },
  {
    id: "sleep-1",
    category: "Sleep",
    milestoneIds: ["sleep-1"],
    title: "My baby won't sleep through the night",
    summary: "Night waking is normal for infants, but consistent routines can help improve sleep duration and quality.",
    solutions: [
      "Establish a consistent bedtime routine (bath, book, song) - even 20 minutes helps signal sleep time",
      "Put baby down drowsy but awake to help them learn self-soothing skills",
      "Keep night interactions calm and quiet to avoid stimulating baby further"
    ],
    citationIds: ["mindell2015", "gradisar2016"]
  },
  {
    id: "sleep-2",
    category: "Sleep",
    milestoneIds: ["sleep-1"],
    title: "Sleep regression at 4 months",
    summary: "Many babies experience sleep disruption around 4 months as their sleep patterns mature. This is temporary.",
    solutions: [
      "Maintain consistent sleep cues and routines even when sleep seems disrupted",
      "This regression often resolves within 2-4 weeks with consistent responses",
      "Ensure baby is getting enough daytime feeds as hunger can cause night waking"
    ],
    citationIds: ["sadeh2010", "mindell2015"]
  },
  {
    id: "sleep-3",
    category: "Sleep",
    milestoneIds: ["sleep-2"],
    title: "My baby fights the third nap",
    summary: "Around 7-9 months, babies often resist the late afternoon nap as they transition to two naps.",
    solutions: [
      "Try an earlier bedtime instead of forcing the third nap",
      "Watch for sleepy cues rather than the clock",
      "Keep the transition gradual over 1-2 weeks"
    ],
    citationIds: ["mindell2015"]
  },
  {
    id: "sleep-4",
    category: "Sleep",
    milestoneIds: ["sleep-3"],
    title: "Transitioning to one nap is hard",
    summary: "The two-to-one nap transition can be bumpy, with some days needing two naps and others just one.",
    solutions: [
      "Allow flexibility - some days may still need two naps during the transition",
      "Move the single nap to midday, around 12-1pm",
      "Use an early bedtime on days when they only had one short nap"
    ],
    citationIds: ["mindell2015", "sadeh2010"]
  },
  {
    id: "sleep-5",
    category: "Sleep",
    milestoneIds: ["sleep-4"],
    title: "My toddler keeps getting out of bed",
    summary: "Moving to a toddler bed often brings boundary testing and multiple curtain calls.",
    solutions: [
      "Use a consistent, boring response - walk them back to bed with minimal interaction",
      "Consider a toddler clock that shows when it's okay to get up",
      "Ensure the room is safe and boring so there's nothing exciting to explore"
    ],
    citationIds: ["gradisar2016"]
  },
  {
    id: "sleep-6",
    category: "Sleep",
    milestoneIds: ["sleep-5"],
    title: "My toddler is dropping their last nap",
    summary: "Between 2.5-4 years, most children transition from napping to quiet time.",
    solutions: [
      "Replace naptime with quiet time in their room with books or calm activities",
      "Move bedtime 30-60 minutes earlier to compensate for lost sleep",
      "Expect some cranky late afternoons during the transition"
    ],
    citationIds: ["mindell2015"]
  },
  {
    id: "motor-1",
    category: "Motor",
    milestoneIds: ["motor-1"],
    title: "My baby hates tummy time",
    summary: "Many babies initially resist tummy time, but it's essential for developing head control, core strength, and preventing flat spots.",
    solutions: [
      "Start with short sessions (3-5 minutes) several times daily rather than long sessions",
      "Try tummy time on your chest while reclined - babies often tolerate this better",
      "Use toys or a mirror at eye level to make tummy time more engaging"
    ],
    citationIds: ["hewitt2017", "kuo2008"]
  },
  {
    id: "motor-2",
    category: "Motor",
    milestoneIds: ["motor-1", "motor-2"],
    title: "Is my baby developing motor skills on schedule?",
    summary: "There's a wide range of normal for when babies reach motor milestones like rolling, sitting, and walking.",
    solutions: [
      "Provide varied floor play opportunities - container devices limit movement practice",
      "Focus on providing opportunities rather than 'teaching' specific movements",
      "Consult your pediatrician if you notice asymmetry or significant delays beyond typical ranges"
    ],
    citationIds: ["libertus2013", "hewitt2017"]
  },
  {
    id: "motor-3",
    category: "Motor",
    milestoneIds: ["motor-3"],
    title: "My baby isn't walking yet",
    summary: "Walking typically begins between 9-18 months. Late walkers often become confident walkers quickly once they start.",
    solutions: [
      "Provide safe furniture to cruise along and practice pulling up",
      "Avoid walkers which can delay walking and pose safety risks",
      "Let them go barefoot indoors to develop balance and foot strength"
    ],
    citationIds: ["libertus2013", "kuo2008"]
  },
  {
    id: "motor-4",
    category: "Motor",
    milestoneIds: ["motor-4", "motor-5"],
    title: "My toddler is so clumsy",
    summary: "Toddlers are naturally unsteady as they develop coordination. Frequent falls are normal.",
    solutions: [
      "Create a safe environment for exploration with soft surfaces",
      "Encourage active play to build coordination and strength",
      "Avoid criticizing falls - they learn by trying again"
    ],
    citationIds: ["hewitt2017"]
  },
  {
    id: "motor-5",
    category: "Motor",
    milestoneIds: ["motor-6"],
    title: "My toddler can't pedal yet",
    summary: "Pedaling requires complex coordination. Many children don't master it until age 3-4.",
    solutions: [
      "Start with a balance bike to develop steering and balance first",
      "Practice on flat, safe surfaces with plenty of room",
      "Be patient - this is a complex skill that takes time"
    ],
    citationIds: ["libertus2013"]
  },
  {
    id: "communication-1",
    category: "Communication",
    milestoneIds: ["comm-1", "comm-2"],
    title: "My baby isn't talking yet",
    summary: "Language development varies widely. First words typically appear between 10-14 months, but the range is broad.",
    solutions: [
      "Talk to your baby frequently throughout the day, narrating your activities",
      "Use 'parentese' (higher pitch, slower speech, exaggerated expressions) - babies respond more to this",
      "Practice conversational turn-taking even with babbles - pause and respond as if having a conversation"
    ],
    citationIds: ["tamislemonda2001", "weisleder2013"]
  },
  {
    id: "communication-2",
    category: "Communication",
    milestoneIds: ["comm-1", "comm-2", "comm-3"],
    title: "How can I boost my baby's language development?",
    summary: "Early language exposure has lasting effects on vocabulary and cognitive development.",
    solutions: [
      "Read to your baby daily - even in infancy, book sharing promotes language skills",
      "Quality of language matters more than quantity - responsive, contingent talk is most beneficial",
      "Limit screen time and prioritize face-to-face interactions for language learning"
    ],
    citationIds: ["zauche2016", "tamislemonda2001"]
  },
  {
    id: "communication-3",
    category: "Communication",
    milestoneIds: ["comm-3", "comm-4"],
    title: "I can't understand what my toddler is saying",
    summary: "It's normal for toddlers' speech to be unclear to others. Pronunciation improves gradually.",
    solutions: [
      "Model the correct pronunciation without criticizing their attempt",
      "By age 2, familiar adults should understand about 50% of speech",
      "By age 3, strangers should understand about 75% of speech"
    ],
    citationIds: ["weisleder2013"]
  },
  {
    id: "communication-4",
    category: "Communication",
    milestoneIds: ["comm-5"],
    title: "My toddler asks 'why' constantly",
    summary: "The 'why' phase is exhausting but shows healthy cognitive development and curiosity.",
    solutions: [
      "Try to answer simply and honestly when possible",
      "It's okay to say 'I don't know, let's find out together'",
      "Sometimes 'why' just means 'keep talking to me' - they want connection"
    ],
    citationIds: ["tamislemonda2001"]
  }
];

export function getConcernsByCategory(category: string): MilestoneConcern[] {
  if (category === "All") {
    return concerns;
  }
  return concerns.filter(c => c.category === category);
}

export function getConcernsByMilestoneId(milestoneId: string): MilestoneConcern[] {
  return concerns.filter(c => c.milestoneIds.includes(milestoneId));
}

export function getCitationsByIds(ids: string[]): Citation[] {
  return ids.map(id => citations[id]).filter(Boolean);
}
