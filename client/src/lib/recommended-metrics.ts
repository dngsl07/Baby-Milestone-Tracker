export interface RecommendedMetrics {
  milkMlPerDay: { min: number; max: number };
  sleepHoursPerDay: { min: number; max: number };
  feedingsPerDay: { min: number; max: number };
}

export function getRecommendedMetrics(ageMonths: number): RecommendedMetrics {
  if (ageMonths < 1) {
    return {
      milkMlPerDay: { min: 450, max: 700 },
      sleepHoursPerDay: { min: 14, max: 17 },
      feedingsPerDay: { min: 8, max: 12 },
    };
  } else if (ageMonths < 2) {
    return {
      milkMlPerDay: { min: 600, max: 900 },
      sleepHoursPerDay: { min: 14, max: 17 },
      feedingsPerDay: { min: 7, max: 9 },
    };
  } else if (ageMonths < 4) {
    return {
      milkMlPerDay: { min: 750, max: 1050 },
      sleepHoursPerDay: { min: 14, max: 16 },
      feedingsPerDay: { min: 6, max: 8 },
    };
  } else if (ageMonths < 6) {
    return {
      milkMlPerDay: { min: 800, max: 1100 },
      sleepHoursPerDay: { min: 12, max: 15 },
      feedingsPerDay: { min: 5, max: 7 },
    };
  } else if (ageMonths < 9) {
    return {
      milkMlPerDay: { min: 700, max: 950 },
      sleepHoursPerDay: { min: 12, max: 15 },
      feedingsPerDay: { min: 4, max: 6 },
    };
  } else if (ageMonths < 12) {
    return {
      milkMlPerDay: { min: 600, max: 850 },
      sleepHoursPerDay: { min: 12, max: 14 },
      feedingsPerDay: { min: 3, max: 5 },
    };
  } else if (ageMonths < 18) {
    return {
      milkMlPerDay: { min: 400, max: 600 },
      sleepHoursPerDay: { min: 11, max: 14 },
      feedingsPerDay: { min: 2, max: 4 },
    };
  } else if (ageMonths < 24) {
    return {
      milkMlPerDay: { min: 350, max: 500 },
      sleepHoursPerDay: { min: 11, max: 14 },
      feedingsPerDay: { min: 2, max: 3 },
    };
  } else {
    return {
      milkMlPerDay: { min: 300, max: 450 },
      sleepHoursPerDay: { min: 10, max: 13 },
      feedingsPerDay: { min: 2, max: 3 },
    };
  }
}
