export interface InventoryItem {
  id: number;
  name: string;
  category: string;
  unitPrice: number;
  tax: number;
  weight: number;
  crewPrice: number;
  transport: number;
  rate: number;
  unitCost: number;
  sellingPrice: number;
  profitMargin: number;
  profitPercentage: number;
  stock: number; // Added stock field for management
}

export const INITIAL_DATA: InventoryItem[] = [
  { id: 1, name: "Dove Deodrant", category: "Personal Care", unitPrice: 13.49, tax: 14.87, weight: 0.536, crewPrice: 857.6, transport: 1.48, rate: 2944.8, unitCost: 3802.4, sellingPrice: 4650, profitMargin: 847.6, profitPercentage: 22.29, stock: 45 },
  { id: 2, name: "Secret deodrant", category: "Personal Care", unitPrice: 18.98, tax: 20.92, weight: 0.51, crewPrice: 816, transport: 0.05, rate: 3775.76, unitCost: 4591.76, sellingPrice: 5590, profitMargin: 998.24, profitPercentage: 21.74, stock: 32 },
  { id: 3, name: "Degree deodorant", category: "Personal Care", unitPrice: 11.99, tax: 13.22, weight: 0.698, crewPrice: 1116.8, transport: 1.32, rate: 2617.36, unitCost: 3734.16, sellingPrice: 4550, profitMargin: 815.84, profitPercentage: 21.85, stock: 28 },
  { id: 4, name: "Gillete deodorant", category: "Personal Care", unitPrice: 12.99, tax: 14.32, weight: 0.886, crewPrice: 1417.6, transport: 1.43, rate: 2835.65, unitCost: 4253.25, sellingPrice: 5500, profitMargin: 1246.75, profitPercentage: 29.31, stock: 15 },
  { id: 5, name: "old spice swagg", category: "Personal Care", unitPrice: 13.49, tax: 14.87, weight: 0.564, crewPrice: 902.4, transport: 1.48, rate: 2944.8, unitCost: 3847.2, sellingPrice: 4450, profitMargin: 602.8, profitPercentage: 15.67, stock: 50 },
  { id: 6, name: "old spice sport", category: "Oral Care", unitPrice: 13.03, tax: 14.36, weight: 0.728, crewPrice: 1164.8, transport: 1.43, rate: 2844.38, unitCost: 4009.18, sellingPrice: 5100, profitMargin: 1090.82, profitPercentage: 27.21, stock: 12 },
  { id: 7, name: "colgete", category: "Oral Care", unitPrice: 10.99, tax: 12.11, weight: 1.062, crewPrice: 1699.2, transport: 1.21, rate: 2399.06, unitCost: 4098.26, sellingPrice: 4890, profitMargin: 791.74, profitPercentage: 19.32, stock: 60 },
  { id: 8, name: "crest 3d", category: "Oral Care", unitPrice: 12, tax: 13.23, weight: 0.852, crewPrice: 1363.2, transport: 1.32, rate: 2619.54, unitCost: 3982.74, sellingPrice: 5250, profitMargin: 1267.26, profitPercentage: 31.82, stock: 22 },
  { id: 9, name: "crest complete scope", category: "Oral Care", unitPrice: 9.48, tax: 10.45, weight: 1.21, crewPrice: 1936, transport: 1.04, rate: 2069.44, unitCost: 4005.44, sellingPrice: 4900, profitMargin: 894.56, profitPercentage: 22.33, stock: 35 },
  { id: 10, name: "crest pro health", category: "Oral Care", unitPrice: 13.98, tax: 15.41, weight: 0.976, crewPrice: 1561.6, transport: 1.54, rate: 3051.76, unitCost: 4613.36, sellingPrice: 5150, profitMargin: 536.64, profitPercentage: 11.63, stock: 18 },
  { id: 11, name: "crest scoop", category: "Skincare", unitPrice: 12.7, tax: 14, weight: 1.1, crewPrice: 1760, transport: 1.4, rate: 2772.35, unitCost: 4532.35, sellingPrice: 5100, profitMargin: 567.65, profitPercentage: 12.52, stock: 40 },
  { id: 12, name: "Cerave Cream 2 in 1", category: "Skincare", unitPrice: 19.99, tax: 22.04, weight: 1.118, crewPrice: 1788.8, transport: 2.2, rate: 4363.72, unitCost: 6152.52, sellingPrice: 7600, profitMargin: 1447.48, profitPercentage: 23.53, stock: 25 },
  { id: 13, name: "Cetaphil cream 2 in 1", category: "Skincare", unitPrice: 16.33, tax: 18, weight: 1.206, crewPrice: 1929.6, transport: 1.8, rate: 3564.76, unitCost: 5494.36, sellingPrice: 6300, profitMargin: 805.64, profitPercentage: 14.66, stock: 30 },
  { id: 14, name: "Cetaphil cleanser", category: "Skincare", unitPrice: 16.33, tax: 18, weight: 1.378, crewPrice: 2204.8, transport: 1.8, rate: 3564.76, unitCost: 5769.56, sellingPrice: 5800, profitMargin: 30.44, profitPercentage: 0.53, stock: 55 },
  { id: 15, name: "Cetaphil lotion", category: "Skincare", unitPrice: 19.05, tax: 21, weight: 1.378, crewPrice: 2204.8, transport: 2.1, rate: 4158.52, unitCost: 6363.32, sellingPrice: 6400, profitMargin: 36.68, profitPercentage: 0.58, stock: 42 },
  { id: 16, name: "Avenoo wash/lotion", category: "Baby Care", unitPrice: 7.97, tax: 8.79, weight: 0.613, crewPrice: 980.8, transport: 0.88, rate: 1739.81, unitCost: 2720.61, sellingPrice: 3450, profitMargin: 729.39, profitPercentage: 26.81, stock: 20 },
  { id: 17, name: "Aquaphore baby", category: "Skincare", unitPrice: 16.77, tax: 18.49, weight: 0.452, crewPrice: 723.2, transport: 1.85, rate: 3660.81, unitCost: 4384.01, sellingPrice: 4900, profitMargin: 515.99, profitPercentage: 11.77, stock: 15 },
  { id: 18, name: "Aquaphore advanced", category: "Baby Care", unitPrice: 18.37, tax: 20.25, weight: 0.452, crewPrice: 723.2, transport: 2.03, rate: 4010.08, unitCost: 4733.28, sellingPrice: 4900, profitMargin: 166.72, profitPercentage: 3.52, stock: 10 },
  { id: 19, name: "Aquaphore adva baby", category: "Skincare", unitPrice: 14.97, tax: 16.5, weight: 0.452, crewPrice: 723.2, transport: 1.65, rate: 3267.88, unitCost: 3991.08, sellingPrice: 4500, profitMargin: 508.92, profitPercentage: 12.75, stock: 22 },
  { id: 20, name: "Eos Lotion", category: "Lip Care", unitPrice: 9.97, tax: 10.99, weight: 0.53, crewPrice: 848, transport: 1.1, rate: 2176.4, unitCost: 3024.4, sellingPrice: 3450, profitMargin: 425.6, profitPercentage: 14.07, stock: 38 },
  { id: 21, name: "Carmex", category: "Other", unitPrice: 0.83, tax: 0.92, weight: 0.001, crewPrice: 1.6, transport: 0.09, rate: 181.73, unitCost: 183.33, sellingPrice: 340, profitMargin: 156.67, profitPercentage: 85.46, stock: 100 },
  { id: 22, name: "Extra", category: "Lip Care", unitPrice: 17.99, tax: 19.83, weight: 0.89, crewPrice: 1424, transport: 1.98, rate: 3927.13, unitCost: 5351.13, sellingPrice: 6550, profitMargin: 1198.87, profitPercentage: 22.4, stock: 12 },
  { id: 23, name: "Eos lipgloss 5pcs", category: "Baby Care", unitPrice: 13.49, tax: 14.87, weight: 0.02, crewPrice: 32, transport: 1.49, rate: 2944.8, unitCost: 2976.8, sellingPrice: 3400, profitMargin: 423.2, profitPercentage: 14.22, stock: 25 },
  { id: 24, name: "B&B Mist splash", category: "Food", unitPrice: 6.26, tax: 6.9, weight: 0.266, crewPrice: 425.6, transport: 0.69, rate: 1366.53, unitCost: 1792.13, sellingPrice: 2490, profitMargin: 697.87, profitPercentage: 38.94, stock: 30 },
  { id: 25, name: "Chia seed", category: "Food", unitPrice: 8.69, tax: 8.91, weight: 0, crewPrice: 700, transport: 0.89, rate: 1763.64, unitCost: 2463.64, sellingPrice: 2850, profitMargin: 386.36, profitPercentage: 15.68, stock: 40 },
  { id: 26, name: "Almond", category: "Food", unitPrice: 12.99, tax: 13.31, weight: 0, crewPrice: 700, transport: 1.33, rate: 2636.32, unitCost: 3336.32, sellingPrice: 3700, profitMargin: 363.68, profitPercentage: 10.9, stock: 35 },
  { id: 27, name: "Cranberry", category: "Food", unitPrice: 9.99, tax: 10.24, weight: 0, crewPrice: 900, transport: 1.02, rate: 2027.47, unitCost: 2927.47, sellingPrice: 3450, profitMargin: 522.53, profitPercentage: 17.85, stock: 28 },
  { id: 28, name: "Collagen", category: "Supplements", unitPrice: 17.99, tax: 18.44, weight: 0.516, crewPrice: 825.6, transport: 1.84, rate: 3651.07, unitCost: 4476.67, sellingPrice: 5590, profitMargin: 1113.33, profitPercentage: 24.87, stock: 15 },
  { id: 29, name: "Prenatal", category: "Supplements", unitPrice: 18.99, tax: 19.46, weight: 0.344, crewPrice: 550.4, transport: 1.95, rate: 3854.02, unitCost: 4404.42, sellingPrice: 5450, profitMargin: 1045.58, profitPercentage: 23.74, stock: 20 },
  { id: 30, name: "Ashewagenda", category: "Supplements", unitPrice: 16.49, tax: 16.9, weight: 0.196, crewPrice: 313.6, transport: 1.69, rate: 3346.65, unitCost: 3660.25, sellingPrice: 4950, profitMargin: 1289.75, profitPercentage: 35.24, stock: 25 },
  { id: 31, name: "Zink", category: "Supplements", unitPrice: 9.99, tax: 10.24, weight: 0.37, crewPrice: 592, transport: 1.02, rate: 2027.47, unitCost: 2619.47, sellingPrice: 3500, profitMargin: 880.53, profitPercentage: 33.61, stock: 45 },
  { id: 32, name: "D3", category: "Supplements", unitPrice: 14.35, tax: 14.71, weight: 0.132, crewPrice: 211.2, transport: 1.47, rate: 2912.33, unitCost: 3123.53, sellingPrice: 4200, profitMargin: 1076.47, profitPercentage: 34.46, stock: 50 },
  { id: 33, name: "Magnesium", category: "Supplements", unitPrice: 13, tax: 13.33, weight: 0.244, crewPrice: 390.4, transport: 1.33, rate: 2638.35, unitCost: 3028.75, sellingPrice: 4399, profitMargin: 1370.25, profitPercentage: 45.24, stock: 35 },
  { id: 34, name: "Nido", category: "Food", unitPrice: 25.49, tax: 26.13, weight: 0, crewPrice: 1400, transport: 1, rate: 4882.91, unitCost: 6282.91, sellingPrice: 7200, profitMargin: 917.1, profitPercentage: 14.6, stock: 10 },
  { id: 35, name: "Olive oil", category: "Hair Care", unitPrice: 17.99, tax: 18.44, weight: 0, crewPrice: 1200, transport: 1.84, rate: 3651.07, unitCost: 4851.07, sellingPrice: 5550, profitMargin: 698.93, profitPercentage: 14.41, stock: 18 },
  { id: 36, name: "Dove shampoo pair", category: "Personal Care", unitPrice: 11.99, tax: 13.22, weight: 0, crewPrice: 1100, transport: 1.32, rate: 2617.36, unitCost: 3717.36, sellingPrice: 5600, profitMargin: 1882.64, profitPercentage: 50.64, stock: 22 },
  { id: 37, name: "Oldspice Body wash pair", category: "Skincare", unitPrice: 9.99, tax: 11.09, weight: 0, crewPrice: 900, transport: 1.11, rate: 2196.1, unitCost: 3096.1, sellingPrice: 5490, profitMargin: 2393.9, profitPercentage: 77.32, stock: 15 },
  { id: 38, name: "Laroche cream", category: "Other", unitPrice: 16.54, tax: 18.24, weight: 0.5, crewPrice: 800, transport: 1.82, rate: 3610.6, unitCost: 4410.6, sellingPrice: 4950, profitMargin: 539.4, profitPercentage: 12.23, stock: 30 },
  { id: 39, name: "Lil critters", category: "Lip Care", unitPrice: 9.49, tax: 9.73, weight: 0.766, crewPrice: 1072.4, transport: 0.97, rate: 1926, unitCost: 2998.4, sellingPrice: 3600, profitMargin: 601.6, profitPercentage: 20.06, stock: 40 },
  { id: 40, name: "VS Lipgloss", category: "Skincare", unitPrice: 3.3, tax: 3.64, weight: 0.004, crewPrice: 6.4, transport: 0.36, rate: 720.37, unitCost: 726.77, sellingPrice: 1150, profitMargin: 423.23, profitPercentage: 58.23, stock: 60 },
  { id: 41, name: "Amlactin", category: "Other", unitPrice: 14, tax: 15.44, weight: 0.634, crewPrice: 1014.4, transport: 1.54, rate: 3056.13, unitCost: 4070.53, sellingPrice: 4500, profitMargin: 429.47, profitPercentage: 10.55, stock: 25 },
  { id: 42, name: "Similac", category: "Food", unitPrice: 38.68, tax: 39.65, weight: 0, crewPrice: 600, transport: 1, rate: 7317, unitCost: 7917, sellingPrice: 9250, profitMargin: 1333, profitPercentage: 16.84, stock: 8 },
  { id: 43, name: "Skippy peanut butter", category: "Other", unitPrice: 7.69, tax: 7.88, weight: 0, crewPrice: 800, transport: 1, rate: 1598.81, unitCost: 2398.81, sellingPrice: 3550, profitMargin: 1151.2, profitPercentage: 47.99, stock: 20 },
  { id: 44, name: "Laroche double matt", category: "Lip Care", unitPrice: 15, tax: 16.54, weight: 0.15, crewPrice: 240, transport: 1.65, rate: 3274.43, unitCost: 3514.43, sellingPrice: 4750, profitMargin: 1235.58, profitPercentage: 35.16, stock: 15 },
  { id: 45, name: "Aquaphore lip gloss pair", category: "Makeup", unitPrice: 5.84, tax: 6.44, weight: 0.01, crewPrice: 16, transport: 0.05, rate: 1167.95, unitCost: 1183.95, sellingPrice: 1900, profitMargin: 716.05, profitPercentage: 60.48, stock: 50 },
  { id: 46, name: "Coconut oil", category: "Makeup", unitPrice: 17.99, tax: 18.44, weight: 0, crewPrice: 1400, transport: 0.01, rate: 3320.96, unitCost: 4720.96, sellingPrice: 6500, profitMargin: 1779.05, profitPercentage: 37.68, stock: 12 },
  { id: 47, name: "Maybelline", category: "Oral Care", unitPrice: 9.97, tax: 10.99, weight: 0.12, crewPrice: 192, transport: 0.01, rate: 1980.35, unitCost: 2172.35, sellingPrice: 3200, profitMargin: 1027.65, profitPercentage: 47.31, stock: 30 },
  { id: 48, name: "Collgate toothbrush 8 pack", category: "Skincare", unitPrice: 11.99, tax: 13.22, weight: 0.12, crewPrice: 192, transport: 0.01, rate: 2381.22, unitCost: 2573.22, sellingPrice: 3200, profitMargin: 626.78, profitPercentage: 24.36, stock: 25 },
  { id: 49, name: "Cerave lotion 355ml", category: "Skincare", unitPrice: 9.9, tax: 10.91, weight: 0.355, crewPrice: 568, transport: 0.09, rate: 1980.86, unitCost: 2548.86, sellingPrice: 3100, profitMargin: 551.15, profitPercentage: 21.62, stock: 40 },
  { id: 50, name: "Cerave Hydrating clean 355ml", category: "Food", unitPrice: 9.9, tax: 10.91, weight: 0.355, crewPrice: 568, transport: 0.1, rate: 1982.66, unitCost: 2550.66, sellingPrice: 3100, profitMargin: 549.35, profitPercentage: 21.54, stock: 35 },
  { id: 51, name: "JIF creamy butter", category: "Personal Care", unitPrice: 10.98, tax: 11.25, weight: 0, crewPrice: 800, transport: 0.3, rate: 2079.81, unitCost: 2879.81, sellingPrice: 3450, profitMargin: 570.19, profitPercentage: 19.8, stock: 20 },
  { id: 52, name: "Dove soap", category: "Skincare", unitPrice: 14.99, tax: 16.53, weight: 0, crewPrice: 800, transport: 0.3, rate: 3028.77, unitCost: 3828.77, sellingPrice: 5600, profitMargin: 1771.23, profitPercentage: 46.26, stock: 45 },
  { id: 53, name: "Cerave SA lotion 237ml", category: "Food", unitPrice: 11, tax: 12.13, weight: 0.3, crewPrice: 480, transport: 0.3, rate: 2236.95, unitCost: 2716.95, sellingPrice: 3100, profitMargin: 383.05, profitPercentage: 14.1, stock: 30 },
  { id: 54, name: "Cheerios honey", category: "Skincare", unitPrice: 6.19, tax: 6.34, weight: 0, crewPrice: 700, transport: 0.3, rate: 1196.06, unitCost: 1896.06, sellingPrice: 2850, profitMargin: 953.95, profitPercentage: 50.31, stock: 25 },
  { id: 55, name: "Aveeno lotion 227g", category: "Food", unitPrice: 4, tax: 4.5, weight: 0.227, crewPrice: 363.2, transport: 0.1, rate: 828, unitCost: 1191.2, sellingPrice: 1550, profitMargin: 358.8, profitPercentage: 43.33, stock: 50 },
  { id: 56, name: "Nutella bread steak", category: "Skincare", unitPrice: 15.5, tax: 15.89, weight: 0, crewPrice: 800, transport: 0.1, rate: 2877.75, unitCost: 3677.75, sellingPrice: 3800, profitMargin: 122.25, profitPercentage: 14.76, stock: 15 },
  { id: 57, name: "Cerave daily lotion 355ml", category: "Oral Care", unitPrice: 7.93, tax: 8.74, weight: 0.335, crewPrice: 536, transport: 0.15, rate: 1600.71, unitCost: 2136.71, sellingPrice: 2900, profitMargin: 763.29, profitPercentage: 92.18, stock: 40 },
  { id: 58, name: "Oral B floss", category: "Personal Care", unitPrice: 10.99, tax: 12.12, weight: 0.1, crewPrice: 160, transport: 0.1, rate: 2198.97, unitCost: 2358.97, sellingPrice: 3000, profitMargin: 641.03, profitPercentage: 77.42, stock: 50 },
  { id: 59, name: "Irish Soap", category: "Lip Care", unitPrice: 9.49, tax: 10.46, weight: 0, crewPrice: 1000, transport: 0.15, rate: 1910.29, unitCost: 2910.29, sellingPrice: 4000, profitMargin: 1089.71, profitPercentage: 131.61, stock: 35 },
  { id: 60, name: "Eos lipbalm 9pcs", category: "Food", unitPrice: 11.99, tax: 13.22, weight: 0.09, crewPrice: 144, transport: 0.1, rate: 2397.42, unitCost: 2541.42, sellingPrice: 3000, profitMargin: 458.58, profitPercentage: 55.38, stock: 20 },
  { id: 61, name: "Pistachios", category: "Oral Care", unitPrice: 15.98, tax: 16.38, weight: 0, crewPrice: 700, transport: 0.1, rate: 2966.31, unitCost: 3666.31, sellingPrice: 4670, profitMargin: 1003.69, profitPercentage: 121.22, stock: 15 },
  { id: 62, name: "Crest Floouride", category: "Lip Care", unitPrice: 8.99, tax: 9.91, weight: 0, crewPrice: 1500, transport: 0, rate: 1784.07, unitCost: 3284.07, sellingPrice: 4500, profitMargin: 1215.93, profitPercentage: 146.85, stock: 25 },
  { id: 63, name: "Aquaphore lipgloss", category: "Other", unitPrice: 2.5, tax: 2.76, weight: 0.09, crewPrice: 144, transport: 0.1, rate: 514.13, unitCost: 658.13, sellingPrice: 1990, profitMargin: 1331.88, profitPercentage: 160.85, stock: 40 }
];
