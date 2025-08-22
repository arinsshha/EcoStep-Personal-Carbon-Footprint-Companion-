const mockData = {
  kpis: [
    { label: "This Week", value: "12.4 kg CO₂" },
    { label: "This Month", value: "52.7 kg CO₂" },
    { label: "Saved", value: "8.2 kg CO₂" }
  ],
  weekly: [
    { day: "Mon", co2: 1.2 },
    { day: "Tue", co2: 2.1 },
    { day: "Wed", co2: 1.7 },
    { day: "Thu", co2: 2.3 },
    { day: "Fri", co2: 1.5 },
    { day: "Sat", co2: 2.0 },
    { day: "Sun", co2: 1.6 }
  ],
  categories: [
    { category: "Travel", value: 45 },
    { category: "Food", value: 30 },
    { category: "Energy", value: 25 }
  ],
  activities: [
    { type: "Biked to work", co2: 0.0 },
    { type: "Used public transport", co2: 1.2 },
    { type: "Ate vegetarian meal", co2: 0.4 }
  ],
  suggestions: [
    "Try carpooling twice a week",
    "Switch to LED bulbs",
    "Eat more plant-based meals"
  ],
  badges: ["Eco Starter", "Car-Free Hero", "Green Eater"]
};

export default mockData;
