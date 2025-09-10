// Sample groundwater data based on INGRES GIS specifications
export const nationalStats = {
  "2024-25": {
    totalAssessmentUnits: 6057,
    annualExtractableResources: 381.65, // BCM
    totalGroundWaterExtraction: 238.45, // BCM
    averageRainfall: 1068.72, // mm
    groundWaterRecharge: 421.16, // BCM
    naturalDischarges: 37.69 // BCM
  },
  "2020-21": {
    totalAssessmentUnits: 5976,
    annualExtractableResources: 378.12,
    totalGroundWaterExtraction: 235.78,
    averageRainfall: 1045.23,
    groundWaterRecharge: 415.34,
    naturalDischarges: 36.89
  }
};

export const assessmentCategories = {
  safe: { 
    name: "Safe", 
    criteria: "SoE < 70%", 
    count: 4322, 
    color: "#22c55e",
    description: "Areas with sustainable groundwater extraction"
  },
  semiCritical: { 
    name: "Semi-Critical", 
    criteria: "SoE > 70% and ≤ 90%", 
    count: 734, 
    color: "#eab308",
    description: "Areas requiring careful monitoring"
  },
  critical: { 
    name: "Critical", 
    criteria: "SoE > 90% and ≤ 100%", 
    count: 198, 
    color: "#f97316",
    description: "Areas with high extraction stress"
  },
  overExploited: { 
    name: "Over-Exploited", 
    criteria: "SoE > 100%", 
    count: 714, 
    color: "#ef4444",
    description: "Areas with unsustainable extraction"
  },
  saline: { 
    name: "Saline", 
    criteria: "Poor water quality", 
    count: 89, 
    color: "#8b5cf6",
    description: "Areas with poor groundwater quality"
  },
  hillyNoData: { 
    name: "Hilly Area/No Data", 
    criteria: "Insufficient data", 
    count: 0, 
    color: "#6b7280",
    description: "Areas with insufficient assessment data"
  }
};

export const stateData = [
  {
    id: "AP",
    name: "Andhra Pradesh",
    rainfall: 916.3,
    recharge: 15.8,
    extraction: 12.4,
    resources: 18.2,
    districts: 13,
    assessmentUnits: 175,
    categories: { safe: 110, semiCritical: 35, critical: 20, overExploited: 10 }
  },
  {
    id: "AR",
    name: "Arunachal Pradesh",
    rainfall: 2782.1,
    recharge: 8.9,
    extraction: 0.3,
    resources: 12.1,
    districts: 25,
    assessmentUnits: 45,
    categories: { safe: 44, semiCritical: 1, critical: 0, overExploited: 0 }
  },
  {
    id: "AS",
    name: "Assam",
    rainfall: 2818.4,
    recharge: 26.2,
    extraction: 3.8,
    resources: 28.4,
    districts: 33,
    assessmentUnits: 156,
    categories: { safe: 150, semiCritical: 4, critical: 2, overExploited: 0 }
  },
  {
    id: "BR",
    name: "Bihar",
    rainfall: 1205.6,
    recharge: 29.8,
    extraction: 8.7,
    resources: 31.2,
    districts: 38,
    assessmentUnits: 534,
    categories: { safe: 480, semiCritical: 35, critical: 12, overExploited: 7 }
  },
  {
    id: "CG",
    name: "Chhattisgarh",
    rainfall: 1292.8,
    recharge: 14.2,
    extraction: 3.9,
    resources: 16.8,
    districts: 28,
    assessmentUnits: 146,
    categories: { safe: 140, semiCritical: 4, critical: 2, overExploited: 0 }
  },
  {
    id: "GA",
    name: "Goa",
    rainfall: 3005.2,
    recharge: 0.4,
    extraction: 0.1,
    resources: 0.5,
    districts: 2,
    assessmentUnits: 11,
    categories: { safe: 10, semiCritical: 1, critical: 0, overExploited: 0 }
  },
  {
    id: "GJ",
    name: "Gujarat",
    rainfall: 803.4,
    recharge: 15.9,
    extraction: 19.6,
    resources: 17.8,
    districts: 33,
    assessmentUnits: 223,
    categories: { safe: 120, semiCritical: 45, critical: 28, overExploited: 30 }
  },
  {
    id: "HR",
    name: "Haryana",
    rainfall: 617.4,
    recharge: 9.3,
    extraction: 11.9,
    resources: 10.7,
    districts: 22,
    assessmentUnits: 119,
    categories: { safe: 60, semiCritical: 30, critical: 15, overExploited: 14 }
  },
  {
    id: "HP",
    name: "Himachal Pradesh",
    rainfall: 1251.9,
    recharge: 0.9,
    extraction: 0.2,
    resources: 1.1,
    districts: 12,
    assessmentUnits: 78,
    categories: { safe: 75, semiCritical: 2, critical: 1, overExploited: 0 }
  },
  {
    id: "JH",
    name: "Jharkhand",
    rainfall: 1463.2,
    recharge: 4.8,
    extraction: 1.8,
    resources: 5.4,
    districts: 24,
    assessmentUnits: 259,
    categories: { safe: 240, semiCritical: 12, critical: 5, overExploited: 2 }
  },
  {
    id: "KA",
    name: "Karnataka",
    rainfall: 1139.2,
    recharge: 15.3,
    extraction: 15.9,
    resources: 16.8,
    districts: 30,
    assessmentUnits: 175,
    categories: { safe: 95, semiCritical: 40, critical: 25, overExploited: 15 }
  },
  {
    id: "KL",
    name: "Kerala",
    rainfall: 3055.1,
    recharge: 6.8,
    extraction: 4.2,
    resources: 7.5,
    districts: 14,
    assessmentUnits: 152,
    categories: { safe: 130, semiCritical: 15, critical: 5, overExploited: 2 }
  },
  {
    id: "MP",
    name: "Madhya Pradesh",
    rainfall: 1178.5,
    recharge: 35.4,
    extraction: 18.9,
    resources: 37.2,
    districts: 52,
    assessmentUnits: 313,
    categories: { safe: 240, semiCritical: 45, critical: 20, overExploited: 8 }
  },
  {
    id: "MH",
    name: "Maharashtra",
    rainfall: 1156.7,
    recharge: 32.4,
    extraction: 28.7,
    resources: 35.2,
    districts: 36,
    assessmentUnits: 355,
    categories: { safe: 220, semiCritical: 85, critical: 30, overExploited: 20 }
  },
  {
    id: "MN",
    name: "Manipur",
    rainfall: 1467.5,
    recharge: 0.7,
    extraction: 0.1,
    resources: 0.8,
    districts: 16,
    assessmentUnits: 32,
    categories: { safe: 31, semiCritical: 1, critical: 0, overExploited: 0 }
  },
  {
    id: "ML",
    name: "Meghalaya",
    rainfall: 2818.1,
    recharge: 1.8,
    extraction: 0.1,
    resources: 2.1,
    districts: 11,
    assessmentUnits: 22,
    categories: { safe: 22, semiCritical: 0, critical: 0, overExploited: 0 }
  },
  {
    id: "MZ",
    name: "Mizoram",
    rainfall: 2740.8,
    recharge: 0.3,
    extraction: 0.02,
    resources: 0.35,
    districts: 11,
    assessmentUnits: 22,
    categories: { safe: 22, semiCritical: 0, critical: 0, overExploited: 0 }
  },
  {
    id: "NL",
    name: "Nagaland",
    rainfall: 2593.4,
    recharge: 1.2,
    extraction: 0.05,
    resources: 1.4,
    districts: 12,
    assessmentUnits: 24,
    categories: { safe: 24, semiCritical: 0, critical: 0, overExploited: 0 }
  },
  {
    id: "OD",
    name: "Odisha",
    rainfall: 1451.2,
    recharge: 17.2,
    extraction: 4.8,
    resources: 18.9,
    districts: 30,
    assessmentUnits: 314,
    categories: { safe: 290, semiCritical: 18, critical: 4, overExploited: 2 }
  },
  {
    id: "PB",
    name: "Punjab",
    rainfall: 649.2,
    recharge: 20.4,
    extraction: 35.6,
    resources: 22.8,
    districts: 22,
    assessmentUnits: 138,
    categories: { safe: 45, semiCritical: 25, critical: 18, overExploited: 50 }
  },
  {
    id: "RJ",
    name: "Rajasthan",
    rainfall: 531.8,
    recharge: 11.5,
    extraction: 24.8,
    resources: 15.2,
    districts: 33,
    assessmentUnits: 295,
    categories: { safe: 120, semiCritical: 80, critical: 45, overExploited: 50 }
  },
  {
    id: "SK",
    name: "Sikkim",
    rainfall: 3396.2,
    recharge: 0.4,
    extraction: 0.01,
    resources: 0.45,
    districts: 4,
    assessmentUnits: 8,
    categories: { safe: 8, semiCritical: 0, critical: 0, overExploited: 0 }
  },
  {
    id: "TN",
    name: "Tamil Nadu",
    rainfall: 998.6,
    recharge: 22.5,
    extraction: 23.1,
    resources: 23.2,
    districts: 38,
    assessmentUnits: 385,
    categories: { safe: 180, semiCritical: 120, critical: 55, overExploited: 30 }
  },
  {
    id: "TS",
    name: "Telangana",
    rainfall: 905.3,
    recharge: 9.8,
    extraction: 9.2,
    resources: 10.5,
    districts: 33,
    assessmentUnits: 165,
    categories: { safe: 95, semiCritical: 40, critical: 20, overExploited: 10 }
  },
  {
    id: "TR",
    name: "Tripura",
    rainfall: 2663.9,
    recharge: 2.4,
    extraction: 0.3,
    resources: 2.8,
    districts: 8,
    assessmentUnits: 32,
    categories: { safe: 31, semiCritical: 1, critical: 0, overExploited: 0 }
  },
  {
    id: "UP",
    name: "Uttar Pradesh",
    rainfall: 1024.5,
    recharge: 73.2,
    extraction: 68.9,
    resources: 76.8,
    districts: 75,
    assessmentUnits: 820,
    categories: { safe: 520, semiCritical: 180, critical: 70, overExploited: 50 }
  },
  {
    id: "UK",
    name: "Uttarakhand",
    rainfall: 1611.3,
    recharge: 2.9,
    extraction: 1.2,
    resources: 3.4,
    districts: 13,
    assessmentUnits: 95,
    categories: { safe: 85, semiCritical: 7, critical: 2, overExploited: 1 }
  },
  {
    id: "WB",
    name: "West Bengal",
    rainfall: 1582.2,
    recharge: 30.1,
    extraction: 12.8,
    resources: 32.5,
    districts: 23,
    assessmentUnits: 341,
    categories: { safe: 300, semiCritical: 30, critical: 8, overExploited: 3 }
  },
  {
    id: "AN",
    name: "Andaman & Nicobar Islands",
    rainfall: 3180.5,
    recharge: 0.6,
    extraction: 0.05,
    resources: 0.7,
    districts: 3,
    assessmentUnits: 6,
    categories: { safe: 6, semiCritical: 0, critical: 0, overExploited: 0 }
  },
  {
    id: "CH",
    name: "Chandigarh",
    rainfall: 617.8,
    recharge: 0.04,
    extraction: 0.08,
    resources: 0.05,
    districts: 1,
    assessmentUnits: 1,
    categories: { safe: 0, semiCritical: 0, critical: 0, overExploited: 1 }
  },
  {
    id: "DH",
    name: "Dadra & Nagar Haveli and Daman & Diu",
    rainfall: 2476.8,
    recharge: 0.2,
    extraction: 0.15,
    resources: 0.25,
    districts: 3,
    assessmentUnits: 6,
    categories: { safe: 4, semiCritical: 1, critical: 1, overExploited: 0 }
  },
  {
    id: "DL",
    name: "Delhi",
    rainfall: 611.8,
    recharge: 0.3,
    extraction: 0.6,
    resources: 0.35,
    districts: 11,
    assessmentUnits: 22,
    categories: { safe: 5, semiCritical: 7, critical: 5, overExploited: 5 }
  },
  {
    id: "JK",
    name: "Jammu & Kashmir",
    rainfall: 1011.2,
    recharge: 4.2,
    extraction: 1.8,
    resources: 4.8,
    districts: 20,
    assessmentUnits: 140,
    categories: { safe: 125, semiCritical: 10, critical: 3, overExploited: 2 }
  },
  {
    id: "LA",
    name: "Ladakh",
    rainfall: 92.8,
    recharge: 0.1,
    extraction: 0.05,
    resources: 0.12,
    districts: 2,
    assessmentUnits: 4,
    categories: { safe: 3, semiCritical: 1, critical: 0, overExploited: 0 }
  },
  {
    id: "LD",
    name: "Lakshadweep",
    rainfall: 1640.0,
    recharge: 0.01,
    extraction: 0.005,
    resources: 0.012,
    districts: 1,
    assessmentUnits: 1,
    categories: { safe: 1, semiCritical: 0, critical: 0, overExploited: 0 }
  },
  {
    id: "PY",
    name: "Puducherry",
    rainfall: 1240.8,
    recharge: 0.15,
    extraction: 0.18,
    resources: 0.16,
    districts: 4,
    assessmentUnits: 8,
    categories: { safe: 3, semiCritical: 2, critical: 2, overExploited: 1 }
  }
];

export const mapData = {
  india: {
    center: [20.5937, 78.9629],
    zoom: 5,
    bounds: [[6.4627, 68.1097], [35.5131, 97.3953]]
  },
  states: stateData.map(state => ({
    ...state,
    coordinates: getStateCoordinates(state.id)
  }))
};

function getStateCoordinates(stateId) {
  const coordinates = {
    "AP": [15.9129, 79.7400], "AR": [28.2180, 94.7278], "AS": [26.2006, 92.9376],
    "BR": [25.0961, 85.3131], "CG": [21.2787, 81.8661], "GA": [15.2993, 74.1240],
    "GJ": [23.0225, 72.5714], "HR": [29.0588, 76.0856], "HP": [31.1048, 77.1734],
    "JH": [23.6102, 85.2799], "KA": [15.3173, 75.7139], "KL": [10.8505, 76.2711],
    "MP": [22.9734, 78.6569], "MH": [19.7515, 75.7139], "MN": [24.6637, 93.9063],
    "ML": [25.4670, 91.3662], "MZ": [23.1645, 92.9376], "NL": [26.1584, 94.5624],
    "OD": [20.9517, 85.0985], "PB": [31.1471, 75.3412], "RJ": [27.0238, 74.2179],
    "SK": [27.5330, 88.5122], "TN": [11.1271, 78.6569], "TS": [18.1124, 79.0193],
    "TR": [23.9408, 91.9882], "UP": [26.8467, 80.9462], "UK": [30.0668, 79.0193],
    "WB": [22.9868, 87.8550], "AN": [11.7401, 92.6586], "CH": [30.7333, 76.7794],
    "DH": [20.1809, 73.0169], "DL": [28.7041, 77.1025], "JK": [34.0837, 74.7973],
    "LA": [34.1526, 77.5771], "LD": [10.5667, 72.6417], "PY": [11.9416, 79.8083]
  };
  return coordinates[stateId] || [20.5937, 78.9629];
}

export const componentData = {
  command: {
    name: "Command Areas",
    code: "C",
    description: "Irrigation command areas with canal systems"
  },
  nonCommand: {
    name: "Non-Command Areas", 
    code: "NC",
    description: "Areas outside irrigation command systems"
  },
  poorQuality: {
    name: "Poor Water Quality",
    code: "PQ", 
    description: "Areas with saline/brackish groundwater"
  }
};
