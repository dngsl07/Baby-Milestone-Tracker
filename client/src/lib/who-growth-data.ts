// WHO Child Growth Standards - Weight-for-age and Length-for-age percentiles
// Data source: WHO 2006 Child Growth Standards
// Age in months (0-24), values in kg (weight) and cm (height/length)

export interface PercentileData {
  age: number; // months
  p3: number;
  p15: number;
  p50: number;
  p85: number;
  p97: number;
}

// Boys Weight-for-age (kg) - Birth to 24 months
export const boysWeightForAge: PercentileData[] = [
  { age: 0, p3: 2.5, p15: 2.9, p50: 3.3, p85: 3.9, p97: 4.4 },
  { age: 1, p3: 3.4, p15: 3.9, p50: 4.5, p85: 5.1, p97: 5.8 },
  { age: 2, p3: 4.3, p15: 4.9, p50: 5.6, p85: 6.3, p97: 7.1 },
  { age: 3, p3: 5.0, p15: 5.7, p50: 6.4, p85: 7.2, p97: 8.0 },
  { age: 4, p3: 5.6, p15: 6.3, p50: 7.0, p85: 7.8, p97: 8.7 },
  { age: 5, p3: 6.0, p15: 6.7, p50: 7.5, p85: 8.4, p97: 9.3 },
  { age: 6, p3: 6.4, p15: 7.1, p50: 7.9, p85: 8.9, p97: 9.8 },
  { age: 7, p3: 6.7, p15: 7.4, p50: 8.3, p85: 9.2, p97: 10.3 },
  { age: 8, p3: 6.9, p15: 7.7, p50: 8.6, p85: 9.6, p97: 10.7 },
  { age: 9, p3: 7.1, p15: 8.0, p50: 8.9, p85: 9.9, p97: 11.0 },
  { age: 10, p3: 7.4, p15: 8.2, p50: 9.2, p85: 10.2, p97: 11.4 },
  { age: 11, p3: 7.6, p15: 8.4, p50: 9.4, p85: 10.5, p97: 11.7 },
  { age: 12, p3: 7.7, p15: 8.6, p50: 9.6, p85: 10.8, p97: 12.0 },
  { age: 13, p3: 7.9, p15: 8.8, p50: 9.9, p85: 11.0, p97: 12.3 },
  { age: 14, p3: 8.1, p15: 9.0, p50: 10.1, p85: 11.3, p97: 12.6 },
  { age: 15, p3: 8.3, p15: 9.2, p50: 10.3, p85: 11.5, p97: 12.8 },
  { age: 16, p3: 8.4, p15: 9.4, p50: 10.5, p85: 11.7, p97: 13.1 },
  { age: 17, p3: 8.6, p15: 9.6, p50: 10.7, p85: 12.0, p97: 13.4 },
  { age: 18, p3: 8.8, p15: 9.8, p50: 10.9, p85: 12.2, p97: 13.7 },
  { age: 19, p3: 8.9, p15: 10.0, p50: 11.1, p85: 12.5, p97: 13.9 },
  { age: 20, p3: 9.1, p15: 10.1, p50: 11.3, p85: 12.7, p97: 14.2 },
  { age: 21, p3: 9.2, p15: 10.3, p50: 11.5, p85: 12.9, p97: 14.5 },
  { age: 22, p3: 9.4, p15: 10.5, p50: 11.8, p85: 13.2, p97: 14.7 },
  { age: 23, p3: 9.5, p15: 10.7, p50: 12.0, p85: 13.4, p97: 15.0 },
  { age: 24, p3: 9.7, p15: 10.8, p50: 12.2, p85: 13.6, p97: 15.3 },
];

// Girls Weight-for-age (kg) - Birth to 24 months
export const girlsWeightForAge: PercentileData[] = [
  { age: 0, p3: 2.4, p15: 2.8, p50: 3.2, p85: 3.7, p97: 4.2 },
  { age: 1, p3: 3.2, p15: 3.6, p50: 4.2, p85: 4.8, p97: 5.5 },
  { age: 2, p3: 3.9, p15: 4.5, p50: 5.1, p85: 5.8, p97: 6.6 },
  { age: 3, p3: 4.5, p15: 5.2, p50: 5.8, p85: 6.6, p97: 7.5 },
  { age: 4, p3: 5.0, p15: 5.7, p50: 6.4, p85: 7.3, p97: 8.2 },
  { age: 5, p3: 5.4, p15: 6.1, p50: 6.9, p85: 7.8, p97: 8.8 },
  { age: 6, p3: 5.7, p15: 6.5, p50: 7.3, p85: 8.3, p97: 9.3 },
  { age: 7, p3: 6.0, p15: 6.8, p50: 7.6, p85: 8.6, p97: 9.8 },
  { age: 8, p3: 6.3, p15: 7.0, p50: 7.9, p85: 9.0, p97: 10.2 },
  { age: 9, p3: 6.5, p15: 7.3, p50: 8.2, p85: 9.3, p97: 10.5 },
  { age: 10, p3: 6.7, p15: 7.5, p50: 8.5, p85: 9.6, p97: 10.9 },
  { age: 11, p3: 6.9, p15: 7.7, p50: 8.7, p85: 9.9, p97: 11.2 },
  { age: 12, p3: 7.0, p15: 7.9, p50: 8.9, p85: 10.1, p97: 11.5 },
  { age: 13, p3: 7.2, p15: 8.1, p50: 9.2, p85: 10.4, p97: 11.8 },
  { age: 14, p3: 7.4, p15: 8.3, p50: 9.4, p85: 10.6, p97: 12.1 },
  { age: 15, p3: 7.6, p15: 8.5, p50: 9.6, p85: 10.9, p97: 12.4 },
  { age: 16, p3: 7.7, p15: 8.7, p50: 9.8, p85: 11.1, p97: 12.6 },
  { age: 17, p3: 7.9, p15: 8.9, p50: 10.0, p85: 11.4, p97: 12.9 },
  { age: 18, p3: 8.1, p15: 9.1, p50: 10.2, p85: 11.6, p97: 13.2 },
  { age: 19, p3: 8.2, p15: 9.2, p50: 10.4, p85: 11.8, p97: 13.5 },
  { age: 20, p3: 8.4, p15: 9.4, p50: 10.6, p85: 12.1, p97: 13.7 },
  { age: 21, p3: 8.6, p15: 9.6, p50: 10.9, p85: 12.3, p97: 14.0 },
  { age: 22, p3: 8.7, p15: 9.8, p50: 11.1, p85: 12.5, p97: 14.3 },
  { age: 23, p3: 8.9, p15: 10.0, p50: 11.3, p85: 12.8, p97: 14.6 },
  { age: 24, p3: 9.0, p15: 10.2, p50: 11.5, p85: 13.0, p97: 14.8 },
];

// Boys Length/Height-for-age (cm) - Birth to 24 months
export const boysHeightForAge: PercentileData[] = [
  { age: 0, p3: 46.1, p15: 47.9, p50: 49.9, p85: 51.8, p97: 53.7 },
  { age: 1, p3: 50.8, p15: 52.8, p50: 54.7, p85: 56.7, p97: 58.6 },
  { age: 2, p3: 54.4, p15: 56.4, p50: 58.4, p85: 60.4, p97: 62.4 },
  { age: 3, p3: 57.3, p15: 59.4, p50: 61.4, p85: 63.5, p97: 65.5 },
  { age: 4, p3: 59.7, p15: 61.8, p50: 63.9, p85: 66.0, p97: 68.0 },
  { age: 5, p3: 61.7, p15: 63.8, p50: 65.9, p85: 68.0, p97: 70.1 },
  { age: 6, p3: 63.3, p15: 65.5, p50: 67.6, p85: 69.8, p97: 71.9 },
  { age: 7, p3: 64.8, p15: 67.0, p50: 69.2, p85: 71.3, p97: 73.5 },
  { age: 8, p3: 66.2, p15: 68.4, p50: 70.6, p85: 72.8, p97: 75.0 },
  { age: 9, p3: 67.5, p15: 69.7, p50: 72.0, p85: 74.2, p97: 76.5 },
  { age: 10, p3: 68.7, p15: 71.0, p50: 73.3, p85: 75.6, p97: 77.9 },
  { age: 11, p3: 69.9, p15: 72.2, p50: 74.5, p85: 76.9, p97: 79.2 },
  { age: 12, p3: 71.0, p15: 73.4, p50: 75.7, p85: 78.1, p97: 80.5 },
  { age: 13, p3: 72.1, p15: 74.5, p50: 76.9, p85: 79.3, p97: 81.8 },
  { age: 14, p3: 73.1, p15: 75.6, p50: 78.0, p85: 80.5, p97: 83.0 },
  { age: 15, p3: 74.1, p15: 76.6, p50: 79.1, p85: 81.7, p97: 84.2 },
  { age: 16, p3: 75.0, p15: 77.6, p50: 80.2, p85: 82.8, p97: 85.4 },
  { age: 17, p3: 76.0, p15: 78.6, p50: 81.2, p85: 83.9, p97: 86.5 },
  { age: 18, p3: 76.9, p15: 79.6, p50: 82.3, p85: 85.0, p97: 87.7 },
  { age: 19, p3: 77.7, p15: 80.5, p50: 83.2, p85: 86.0, p97: 88.8 },
  { age: 20, p3: 78.6, p15: 81.4, p50: 84.2, p85: 87.0, p97: 89.8 },
  { age: 21, p3: 79.4, p15: 82.3, p50: 85.1, p85: 88.0, p97: 90.9 },
  { age: 22, p3: 80.2, p15: 83.1, p50: 86.0, p85: 89.0, p97: 91.9 },
  { age: 23, p3: 81.0, p15: 83.9, p50: 86.9, p85: 89.9, p97: 92.9 },
  { age: 24, p3: 81.7, p15: 84.8, p50: 87.8, p85: 90.9, p97: 93.9 },
];

// Girls Length/Height-for-age (cm) - Birth to 24 months
export const girlsHeightForAge: PercentileData[] = [
  { age: 0, p3: 45.4, p15: 47.3, p50: 49.1, p85: 51.0, p97: 52.9 },
  { age: 1, p3: 49.8, p15: 51.7, p50: 53.7, p85: 55.6, p97: 57.6 },
  { age: 2, p3: 53.0, p15: 55.0, p50: 57.1, p85: 59.1, p97: 61.1 },
  { age: 3, p3: 55.6, p15: 57.7, p50: 59.8, p85: 61.9, p97: 64.0 },
  { age: 4, p3: 57.8, p15: 59.9, p50: 62.1, p85: 64.3, p97: 66.4 },
  { age: 5, p3: 59.6, p15: 61.8, p50: 64.0, p85: 66.2, p97: 68.5 },
  { age: 6, p3: 61.2, p15: 63.5, p50: 65.7, p85: 68.0, p97: 70.3 },
  { age: 7, p3: 62.7, p15: 65.0, p50: 67.3, p85: 69.6, p97: 71.9 },
  { age: 8, p3: 64.0, p15: 66.4, p50: 68.7, p85: 71.1, p97: 73.5 },
  { age: 9, p3: 65.3, p15: 67.7, p50: 70.1, p85: 72.6, p97: 75.0 },
  { age: 10, p3: 66.5, p15: 69.0, p50: 71.5, p85: 74.0, p97: 76.4 },
  { age: 11, p3: 67.7, p15: 70.3, p50: 72.8, p85: 75.3, p97: 77.8 },
  { age: 12, p3: 68.9, p15: 71.4, p50: 74.0, p85: 76.6, p97: 79.2 },
  { age: 13, p3: 70.0, p15: 72.6, p50: 75.2, p85: 77.8, p97: 80.5 },
  { age: 14, p3: 71.0, p15: 73.7, p50: 76.4, p85: 79.1, p97: 81.7 },
  { age: 15, p3: 72.0, p15: 74.8, p50: 77.5, p85: 80.2, p97: 83.0 },
  { age: 16, p3: 73.0, p15: 75.8, p50: 78.6, p85: 81.4, p97: 84.2 },
  { age: 17, p3: 74.0, p15: 76.8, p50: 79.7, p85: 82.5, p97: 85.4 },
  { age: 18, p3: 74.9, p15: 77.8, p50: 80.7, p85: 83.6, p97: 86.5 },
  { age: 19, p3: 75.8, p15: 78.8, p50: 81.7, p85: 84.7, p97: 87.6 },
  { age: 20, p3: 76.7, p15: 79.7, p50: 82.7, p85: 85.7, p97: 88.7 },
  { age: 21, p3: 77.5, p15: 80.6, p50: 83.7, p85: 86.7, p97: 89.8 },
  { age: 22, p3: 78.4, p15: 81.5, p50: 84.6, p85: 87.7, p97: 90.8 },
  { age: 23, p3: 79.2, p15: 82.3, p50: 85.5, p85: 88.7, p97: 91.9 },
  { age: 24, p3: 80.0, p15: 83.2, p50: 86.4, p85: 89.6, p97: 92.9 },
];

export function getWeightPercentile(sex: "male" | "female", ageMonths: number, weightKg: number): number {
  const data = sex === "male" ? boysWeightForAge : girlsWeightForAge;
  const closest = data.reduce((prev, curr) => 
    Math.abs(curr.age - ageMonths) < Math.abs(prev.age - ageMonths) ? curr : prev
  );
  
  if (weightKg <= closest.p3) return 3;
  if (weightKg <= closest.p15) return 3 + (weightKg - closest.p3) / (closest.p15 - closest.p3) * 12;
  if (weightKg <= closest.p50) return 15 + (weightKg - closest.p15) / (closest.p50 - closest.p15) * 35;
  if (weightKg <= closest.p85) return 50 + (weightKg - closest.p50) / (closest.p85 - closest.p50) * 35;
  if (weightKg <= closest.p97) return 85 + (weightKg - closest.p85) / (closest.p97 - closest.p85) * 12;
  return 97;
}

export function getHeightPercentile(sex: "male" | "female", ageMonths: number, heightCm: number): number {
  const data = sex === "male" ? boysHeightForAge : girlsHeightForAge;
  const closest = data.reduce((prev, curr) => 
    Math.abs(curr.age - ageMonths) < Math.abs(prev.age - ageMonths) ? curr : prev
  );
  
  if (heightCm <= closest.p3) return 3;
  if (heightCm <= closest.p15) return 3 + (heightCm - closest.p3) / (closest.p15 - closest.p3) * 12;
  if (heightCm <= closest.p50) return 15 + (heightCm - closest.p15) / (closest.p50 - closest.p15) * 35;
  if (heightCm <= closest.p85) return 50 + (heightCm - closest.p50) / (closest.p85 - closest.p50) * 35;
  if (heightCm <= closest.p97) return 85 + (heightCm - closest.p85) / (closest.p97 - closest.p85) * 12;
  return 97;
}
