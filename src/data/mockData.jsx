export const currentWeekData = {
  totalRevenue: 16977,
  averagePerDay: 2425,
  totalCovers: 950,
  daily: [
    {
      day: "Mon",
      posRevenue: 1800,
      eatclubRevenue: 300,
      labourCost: 700,
    },
    {
      day: "Tue",
      posRevenue: 1900,
      eatclubRevenue: 320,
      labourCost: 720,
    },
    {
      day: "Wed",
      posRevenue: 1850,
      eatclubRevenue: 350,
      labourCost: 900,
    },
    {
      day: "Thu",
      posRevenue: 1750,
      eatclubRevenue: 300,
      labourCost: 750,
    },
    {
      day: "Fri",
      posRevenue: 1900,
      eatclubRevenue: 320,
      labourCost: 720,
    },
    {
      day: "Sat",
      posRevenue: 2000,
      eatclubRevenue: 500,
      labourCost: 800,
    },
    {
      day: "Sun",
      posRevenue: 2100,
      eatclubRevenue: 450,
      labourCost: 1000,
    },
  ],
};

export const compareWeekData = {
  summary: {
    totalRevenue: { current: 16469, previous: 15126, growthRate: 8.9 },
    averagePerDay: { current: 2353, previous: 2161, growthRate: 8.9 },
    totalCovers: { current: 911, previous: 837, growthRate: 8.8 },
  },
  daily: [
    {
      day: "Mon",
      posRevenue: { current: 1800, previous: 1650 },
      eatclubRevenue: { current: 300, previous: 280 },
      labourCost: { current: 700, previous: 650 },
      eventImpact: "none",
    },
    {
      day: "Tue",
      posRevenue: { current: 1900, previous: 1720 },
      eatclubRevenue: { current: 320, previous: 300 },
      labourCost: { current: 720, previous: 700 },
      eventImpact: "none",
    },
    {
      day: "Wed",
      posRevenue: { current: 1850, previous: 1700 },
      eatclubRevenue: { current: 350, previous: 320 },
      labourCost: { current: 900, previous: 850 },
      eventImpact: "none",
    },
    {
      day: "Thu",
      posRevenue: { current: 1750, previous: 1600 },
      eatclubRevenue: { current: 300, previous: 280 },
      labourCost: { current: 750, previous: 700 },
      eventImpact: "none",
    },
    {
      day: "Fri",
      posRevenue: { current: 1900, previous: 1800 },
      eatclubRevenue: { current: 320, previous: 300 },
      labourCost: { current: 720, previous: 700 },
      eventImpact: "negative",
    },
    {
      day: "Sat",
      posRevenue: { current: 2000, previous: 1900 },
      eatclubRevenue: { current: 500, previous: 450 },
      labourCost: { current: 800, previous: 750 },
      eventImpact: "positive",
    },
    {
      day: "Sun",
      posRevenue: { current: 2100, previous: 2000 },
      eatclubRevenue: { current: 450, previous: 400 },
      labourCost: { current: 1000, previous: 900 },
      eventImpact: "none",
    },
  ],
};
