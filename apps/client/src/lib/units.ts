export type Unit = "kg" | "lbs";

const LBS_PER_KG = 2.20462;

export const toDisplay = (kg: number, unit: Unit) =>
  unit === "kg" ? kg : kg * LBS_PER_KG;

export const toKg = (value: number, unit: Unit) =>
  unit === "kg" ? value : value / LBS_PER_KG;
