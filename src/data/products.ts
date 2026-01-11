export interface Product {
  id: string;
  name: string;
  category: "water-treatment" | "aqua-feed" | "lab-chlorides";
  tagline: string;
  description: string;
  benefits: string[];
  usage: string;
  image: string;
}

/* ===================== PRODUCTS ===================== */

export const products: Product[] = [
  /* -------- WATER TREATMENT -------- */

{
  id: "aquamin",
  name: "Aquamin Organic Micro",
  category: "water-treatment",
  tagline: "Mineral for L-Vannamei Prawn",
  description:
    "Aquamin is an organic micro-mineral formulation designed to correct mineral deficiencies in aquaculture ponds. It restores mineral balance, improves pigmentation, moulting, shell formation, pond ecology, growth, and survival of prawns.",
  benefits: [
    "Improves mineral levels in pond water",
    "Enhances prawn pigmentation",
    "Supports healthy moulting",
    "Develops strong shell formation",
    "Prevents cramping & soft shell",
    "Improves pond ecology",
    "Increases FCR & survival rate"
  ],
  usage:
    "Apply as per pond mineral status and technician recommendation.",
  image: "/Aquamin.png"
},

{
  id: "min-pro-gold",
  name: "Min-Pro Gold",
  category: "water-treatment",
  tagline: "Vannamei Prawn Specialised Minerals",
  description:
    "Min-Pro Gold is a premium mineral formulation designed specifically for Vannamei shrimp culture. It improves mineral absorption, enhances growth, shell quality, stress resistance, and overall pond performance.",
  benefits: [
    "Specialised for Vannamei prawns",
    "Improves mineral absorption",
    "Enhances growth & survival",
    "Improves shell quality",
    "Reduces stress"
  ],
  usage:
    "Apply as per technical guidance based on pond condition.",
  image: "/minpro-aqua.png"
},

{
  id: "pro-life-d",
  name: "Pro-Life-D",
  category: "water-treatment",
  tagline: "Water + Soil Probiotic",
  description:
    "Pro-Life-D is an advanced water and soil probiotic that binds heavy metals and toxins, controls Vibrio, improves pond water and bottom soil quality, reduces toxic gases, and promotes beneficial plankton blooms.",
  benefits: [
    "Binds heavy metals & toxins",
    "Controls Vibrio bacteria",
    "Reduces ammonia & toxic gases",
    "Improves pond bottom quality",
    "Promotes useful plankton blooms",
    "Prevents gill rot & loose shell"
  ],
  usage:
    "Apply regularly as recommended. Effective across wide pH & salinity range.",
  image: "/pro-life-d.png"
},

{
  id: "pro-ps",
  name: "Pro-PS",
  category: "water-treatment",
  tagline: "Liquid Probiotic",
  description:
    "Pro-PS is a high-density liquid probiotic that utilizes ammonia and hydrogen sulfide, stabilizes pH and alkalinity, improves water and soil quality, prevents black soil formation, and supports plankton growth.",
  benefits: [
    "Utilizes ammonia & H₂S",
    "Maintains optimal pH & alkalinity",
    "Reduces stress & disease risk",
    "Improves phyto & zoo plankton",
    "Prevents black soil formation"
  ],
  usage:
    "Apply regularly based on pond condition. Shelf life minimum 24 months.",
  image: "/Pro-ps.png"
},

{
  id: "yucca-bind",
  name: "Yucca Bind",
  category: "water-treatment",
  tagline: "100% Natural Obnoxious Gas Controller & Oxygen Improver",
  description:
    "Yucca Bind is a yucca plant extract-based formulation that binds harmful and obnoxious gases, reduces ammonia, improves FCR, increases survival rate, and maintains proper pond pH.",
  benefits: [
    "Binds all obnoxious gases",
    "Reduces ammonia",
    "Improves FCR",
    "Increases survival rate",
    "Maintains proper pH"
  ],
  usage:
    "Apply during stress or emergency conditions as required.",
  image: "/Yucca-Bind.png"
},

{
  id: "pro-zeo",
  name: "Pro-Zeo",
  category: "water-treatment",
  tagline: "Zeolite with Probiotics",
  description:
    "Pro-Zeo is a high-CEC natural zeolite enriched with probiotics that adsorbs toxic gases and suspended solids, cleans pond bottom waste, improves oxygen availability, and supports plankton growth.",
  benefits: [
    "Adsorbs toxic gases & solids",
    "Cleans pond bottom waste",
    "Improves bottom oxygen availability",
    "Supports plankton growth",
    "Effective at low dosage"
  ],
  usage:
    "Shrimp ponds: 10–15 kg/acre. Fish ponds: 10 kg/acre.",
  image: "/Pro-Zeo.png"
},

{
  id: "nico-edta",
  name: "Nico EDTA",
  category: "water-treatment",
  tagline: "Hardness & Alkalinity Controller",
  description:
    "Nico EDTA is an effective pond water conditioner that binds heavy metals, controls plankton crash, reduces ammonia, regulates hardness and alkalinity, and improves overall pond water quality.",
  benefits: [
    "Binds heavy metals",
    "Controls plankton crash",
    "Reduces ammonia",
    "Improves pond water quality",
    "Controls hard shell problems"
  ],
  usage:
    "Apply as per water condition and technical recommendation.",
  image: "/Edta.png"
},

{
  id: "oxy-relax",
  name: "Oxy Relax",
  category: "water-treatment",
  tagline: "Highly Oxygen Releasing Tablets",
  description:
    "Oxy Relax is a fast-acting oxygen-releasing tablet designed for emergency low-oxygen conditions. It instantly improves dissolved oxygen and reduces stress in aquatic species.",
  benefits: [
    "Instant oxygen release",
    "Reduces oxygen stress",
    "Improves survival during emergencies",
    "Easy to apply",
    "Safe for fish & prawns"
  ],
  usage:
    "Apply during low DO or stress conditions as required.",
  image: "/oxy-aqua.png"
},

{
  id: "oxy-plus",
  name: "Oxy Plus",
  category: "water-treatment",
  tagline: "Highly Oxygen Releasing Powder",
  description:
    "Oxy Plus is a sustained oxygen-releasing powder used to maintain stable dissolved oxygen levels in ponds and prevent oxygen depletion during high-risk periods.",
  benefits: [
    "Sustained oxygen release",
    "Prevents oxygen depletion",
    "Maintains stable DO levels",
    "Reduces mortality risk",
    "Cost-effective solution"
  ],
  usage:
    "Apply as preventive or during oxygen-stress periods.",
  image: "/oxyplus.png"
},

{
  id: "soil-recondition",
  name: "Soil Recondition",
  category: "water-treatment",
  tagline: "Soil Fertility & Pond Bottom Rejuvenator",
  description:
    "Soil Recondition improves pond soil fertility, corrects mineral deficiencies, maintains stable plankton bloom, reduces harmful gases, supports quick moulting, and lowers production cost.",
  benefits: [
    "Improves soil fertility",
    "Corrects mineral deficiency",
    "Maintains plankton bloom",
    "Reduces ammonia, H₂S & methane",
    "Supports quick moulting",
    "Reduces production cost"
  ],
  usage:
    "Apply during pond preparation or during culture as recommended.",
  image: "/Soil-Recondition.png"
},

  /* -------- AQUA FEED SUPPLEMENTS -------- */

{
  id: "immuno-d",
  name: "Immuno-D",
  category: "aqua-feed",
  tagline: "Ultimate Prawn Food & Complete Defense Modifier",
  description:
    "Immuno-D is a powerful immune booster and defense modifier for prawn culture. It enhances disease resistance, improves survival rate, strengthens immunity, and supports healthy growth during stress and disease-prone periods.",
  benefits: [
    "Boosts immunity",
    "Improves disease resistance",
    "Enhances survival rate",
    "Supports healthy growth",
    "Ideal during stress conditions"
  ],
  usage:
    "Mix with feed as recommended by aquaculture technician.",
  image: "/immuno-bind.png"
},

{
  id: "spiro-d",
  name: "Spiro-D",
  category: "aqua-feed",
  tagline: "Natural Spirulina & Suitable Microbes",
  description:
    "Spiro-D is a spirulina-based nutritional supplement enriched with beneficial microbes. It improves protein intake, enhances growth, boosts immunity, and supports better feed utilization in prawns.",
  benefits: [
    "Rich in natural spirulina",
    "Improves protein availability",
    "Enhances growth performance",
    "Boosts immunity",
    "Improves feed utilization"
  ],
  usage:
    "Mix with feed as per technical recommendation.",
  image: "/spiro-max.png"
},

{
  id: "nico-c",
  name: "Nico-C",
  category: "aqua-feed",
  tagline: "Pure Coated Vitamin C",
  description:
    "Nico-C is a highly stable coated Vitamin C supplement that helps aquatic species cope with temperature-related stress, improves tissue repair, boosts immunity, and enables quick recovery after moulting.",
  benefits: [
    "Helps manage temperature stress",
    "Supports tissue repair",
    "Improves survival & growth",
    "Highly stable in water",
    "Reduces cannibalism after moulting"
  ],
  usage:
    "Mix with Pro-Gel binder and use on the same day.",
  image: "/Nico-c.png"
},

{
  id: "immuno-gel",
  name: "Immuno-Gel",
  category: "aqua-feed",
  tagline: "Enriched Feed Attractant & Binding Agent",
  description:
    "Immuno-Gel is an enriched feed attractant and binding agent that improves feed binding, growth, weight gain, shell formation, and feed conversion ratio (FCR), resulting in better prawn quality.",
  benefits: [
    "Acts as feed binding agent",
    "Improves feed intake",
    "Enhances growth & weight gain",
    "Improves FCR",
    "Supports shell formation"
  ],
  usage:
    "Mix with feed before feeding as recommended.",
  image: "/immuno-Gel.png"
},

{
  id: "audi",
  name: "Audi",
  category: "aqua-feed",
  tagline: "Controls White Gut & White Fecal Matter",
  description:
    "Audi is a specialized formulation designed to prevent and control white gut and white fecal matter problems in shrimp culture, improving digestion and gut health.",
  benefits: [
    "Controls white gut problem",
    "Prevents white fecal matter",
    "Improves digestion",
    "Enhances gut health",
    "Improves feed efficiency"
  ],
  usage:
    "Mix with feed during gut-related issues as advised.",
  image: "/envitc.png"
},

{
  id: "moult-up",
  name: "Moult Up",
  category: "aqua-feed",
  tagline: "Stress Relief & Free Moulting Solution",
  description:
    "Moult Up supports stress-free moulting in prawns by providing essential nutrients required for smooth shell shedding and hardening, reducing moulting-related mortality.",
  benefits: [
    "Supports smooth moulting",
    "Reduces moulting stress",
    "Prevents moulting mortality",
    "Improves shell hardening",
    "Enhances survival"
  ],
  usage:
    "Mix with feed during moulting periods.",
  image: "/aqua-health.png"
},

{
  id: "gut-pro",
  name: "Gut Pro",
  category: "aqua-feed",
  tagline: "Gut Protector & Digestive Enhancer",
  description:
    "Gut Pro is a gut health enhancer containing beneficial microbes that improve digestion, nutrient absorption, and protect against gut-related disorders in prawns and fish.",
  benefits: [
    "Improves gut health",
    "Enhances digestion",
    "Improves nutrient absorption",
    "Reduces gut infections",
    "Improves FCR"
  ],
  usage:
    "Mix with feed regularly as recommended.",
  image: "gut-weight.png"
},

{
  id: "shell-care",
  name: "Shell Care",
  category: "aqua-feed",
  tagline: "Shell Protector & Strengthener",
  description:
    "Shell Care is formulated to strengthen shell structure, prevent soft shell problems, and ensure proper mineral availability for healthy shell development in prawns.",
  benefits: [
    "Strengthens shell formation",
    "Prevents soft shell",
    "Improves mineral balance",
    "Enhances market quality",
    "Reduces shell damage"
  ],
  usage:
    "Mix with feed during shell formation stages.",
  image: "/spiriluna.png"
},

{
  id: "spiro-fish",
  name: "Spiro-Fish",
  category: "aqua-feed",
  tagline: "High Protein Nutrition for Fish",
  description:
    "Spiro-Fish is a spirulina-based high-protein supplement developed for fish culture. It enhances growth rate, improves coloration, immunity, and overall nutritional intake.",
  benefits: [
    "High protein content",
    "Enhances fish growth",
    "Improves coloration",
    "Boosts immunity",
    "Improves feed utilization"
  ],
  usage:
    "Mix with fish feed as per recommendation.",
  image: "/spiriluna.png"
},

{
  id: "bio-diet",
  name: "Bio-Diet",
  category: "aqua-feed",
  tagline: "Biological Defense Modifier Fish Nutrition",
  description:
    "Bio-Diet is a complete nutritional supplement that strengthens biological defense, improves feed quality, enhances growth, and supports better health in fish culture.",
  benefits: [
    "Improves biological defense",
    "Enhances nutrition value",
    "Supports healthy growth",
    "Improves feed efficiency",
    "Boosts immunity"
  ],
  usage:
    "Mix with feed regularly for best results.",
  image: "/bioclean.png"
},

{
  id: "phyto-rich",
  name: "Phyto-Rich",
  category: "aqua-feed",
  tagline: "Plankton Promoter in Aquaculture Ponds",
  description:
    "Phyto-Rich promotes natural phytoplankton growth in aquaculture ponds, improving pond ecology, water quality, and natural food availability for aquatic species.",
  benefits: [
    "Promotes phytoplankton growth",
    "Improves pond ecology",
    "Enhances natural food availability",
    "Improves water quality",
    "Supports healthy growth"
  ],
  usage:
    "Apply as per pond condition and plankton density.",
  image: "/aqua-rich.png"
},

{
  id: "potash-mix",
  name: "Potash Mix",
  category: "aqua-feed",
  tagline: "Prevents White Muscle & Cramps",
  description:
    "Potash Mix is a mineral-based formulation designed to prevent white muscle disease and muscle cramps by improving potassium, zinc, magnesium, and micronutrient availability.",
  benefits: [
    "Prevents white muscle disease",
    "Prevents muscle cramps",
    "Improves mineral utilization",
    "Enhances moulting cycle",
    "Strengthens shell quality"
  ],
  usage:
    "Apply during culture period as recommended.",
  image: "/potash-mix.png"
},


  /* -------- LAB GRADE CHLORIDES -------- */

{
  id: "viran-rx",
  name: "Viran-RX",
  category: "lab-chlorides",
  tagline: "Unique Virucidal Disinfectant",
  description:
    "Viran-RX is a powerful virucidal disinfectant formulated for aquaculture pond hygiene. It provides rapid and effective action against a wide range of pathogenic microbes even under organic load, hard water, and low-temperature conditions. It ensures complete disinfection of water, surfaces, and equipment.",
  benefits: [
    "Rapid action against viruses",
    "Effective under organic load",
    "Works in hard water & low temperatures",
    "Controls biofilms",
    "Reduces disease risk"
  ],
  usage:
    "Apply as per technical guidance. Avoid direct contact with skin, eyes, or respiratory system.",
  image: "/Viran-Rx.png"
},

{
  id: "eliminator",
  name: "Eliminator",
  category: "lab-chlorides",
  tagline: "New Ideal Powerful Bio-Disinfectant",
  description:
    "Eliminator is a broad-spectrum bio-disinfectant designed to control bacteria, viruses, fungi, and mycoplasma in fish and prawn ponds. It improves water quality, reduces gill infections, and prevents disease outbreaks, ensuring healthier pond conditions.",
  benefits: [
    "Powerful against bacteria & viruses",
    "Reduces gill infections",
    "Improves water quality",
    "Prevents disease outbreaks",
    "Maintains pond hygiene"
  ],
  usage:
    "Apply as recommended for preventive or curative treatment.",
  image: "/Eliminator.png"
},

{
  id: "para-killer",
  name: "Para Killer",
  category: "lab-chlorides",
  tagline: "Liquid Parasite Control Solution",
  description:
    "Para Killer is a liquid parasitic control formulation designed to eliminate external and internal parasites in fish culture. It effectively controls parasitic infestations while minimizing stress on aquatic species.",
  benefits: [
    "Kills external parasites",
    "Controls internal parasites",
    "Fast acting formulation",
    "Minimizes stress on fish",
    "Improves survival rate"
  ],
  usage:
    "Use as bath or pond treatment as advised by aquaculture technician.",
  image: "/parakiller.png"
}
];

/* ===================== CATEGORIES ===================== */

export const categories = [
  { id: "water-treatment", name: "Water Treatment", count: 7 },
  { id: "aqua-feed", name: "Aqua Feed Supplements", count: 3 },
  { id: "lab-chlorides", name: "Lab Grade Chlorides", count: 2 }
] as const;

export type CategoryId = typeof categories[number]["id"];
