const prices: Record<string, number> = {
  CIC: 350,
  NBT: 200,
  "NBT EVO": 300,
  MGU: 550,
  ID8: 600,
  "ID8.5": 1500,
};

export const regionChangeStartingPrice = `From €${Math.min(...Object.values(prices))}`;

export const regionChangeOptions = {
  dropdown1: { label: "iDrive Version", choices: Object.keys(prices) },
};

export const regionChangeGuideUrl = "/blog/bmw-idrive-systems-guide#how-to-check-your-idrive-version";

export function getRegionChangePrice(version: string): string | undefined {
  const price = prices[version];
  return typeof price === "number" ? `€${price}` : undefined;
}
