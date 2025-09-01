import { faker } from "@faker-js/faker";

export const generateInfluencers = (count = 2000) => {
  const influencers = [];
  for (let i = 0; i < count; i++) {
    influencers.push({
      id: i + 1,
      name: faker.person.fullName(), // Changed from fullname to findName
      platform: faker.helpers.arrayElement(["Instagram", "YouTube", "TikTok"]),
      followers: faker.number.int({ min: 1000, max: 1000000 }),
      engagementRate: faker.number.int({ min: 1, max: 20 }) + "%",
      country: faker.location.country(),
      category: faker.company.buzzAdjective(),
    });
  }
  return influencers;
};
