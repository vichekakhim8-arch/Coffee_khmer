export type Product = {
  id: string;
  nameKm: string;
  nameEn: string;
  category: "espresso" | "milk" | "cold" | "bean" | "khmer";
  categoryKm: string;
  price: number; // USD
  rating: number;
  description: string;
  descriptionKm: string;
  image: string; // emoji or SVG-data
  badge?: string;
};

export const CATEGORIES: { id: Product["category"] | "all"; labelKm: string; labelEn: string }[] = [
  { id: "all", labelKm: "ទាំងអស់", labelEn: "All" },
  { id: "espresso", labelKm: "អេស្ព្រេសសូ", labelEn: "Espresso" },
  { id: "milk", labelKm: "កាហ្វេទឹកដោះ", labelEn: "Milk Coffee" },
  { id: "cold", labelKm: "កាហ្វេត្រជាក់", labelEn: "Iced Coffee" },
  { id: "khmer", labelKm: "កាហ្វេខ្មែរ", labelEn: "Khmer Style" },
  { id: "bean", labelKm: "គ្រាប់កាហ្វេ", labelEn: "Coffee Beans" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    nameKm: "កាហ្វេអង្គរបុរាណ",
    nameEn: "Angkor Original",
    category: "khmer",
    categoryKm: "កាហ្វេខ្មែរ",
    price: 1.75,
    rating: 4.9,
    badge: "ល្បីបំផុត",
    description:
      "Traditional Khmer-style coffee brewed slowly with condensed milk for a rich, sweet finish.",
    descriptionKm:
      "កាហ្វេខ្មែរបុរាណចំហុយយឺតៗ លាយជាមួយទឹកដោះគោផ្អែម រសជាតិក្រអូប ផ្អែម និងពិសេស។",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p2",
    nameKm: "អេស្ព្រេសសូ",
    nameEn: "Single Espresso",
    category: "espresso",
    categoryKm: "អេស្ព្រេសសូ",
    price: 1.5,
    rating: 4.7,
    description: "A bold single shot of espresso with a smooth golden crema.",
    descriptionKm: "កាហ្វេអេស្ព្រេសសូខ្លាំង និងក្រអូប ជាមួយក្រែមមាស។",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p3",
    nameKm: "កាហ្វេឡាតេ",
    nameEn: "Café Latte",
    category: "milk",
    categoryKm: "កាហ្វេទឹកដោះ",
    price: 2.5,
    rating: 4.8,
    badge: "ថ្មី",
    description: "Silky steamed milk poured over espresso with delicate latte art.",
    descriptionKm: "ទឹកដោះស្រួយ លាយជាមួយអេស្ព្រេសសូ ជាមួយសិល្បៈឡាតេឆើតឆាយ។",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p4",
    nameKm: "កាប៉ូឈីណូ",
    nameEn: "Cappuccino",
    category: "milk",
    categoryKm: "កាហ្វេទឹកដោះ",
    price: 2.75,
    rating: 4.8,
    description: "Classic balance of espresso, steamed milk and a thick layer of foam.",
    descriptionKm: "តុល្យភាពបុរាណរវាងអេស្ព្រេសសូ ទឹកដោះកំដៅ និងស្រទាប់ពពុះក្រាស់។",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p5",
    nameKm: "កាហ្វេទឹកកក",
    nameEn: "Iced Black",
    category: "cold",
    categoryKm: "កាហ្វេត្រជាក់",
    price: 2.0,
    rating: 4.6,
    description: "Bold, refreshing iced black coffee — perfect for hot Cambodian afternoons.",
    descriptionKm: "កាហ្វេខ្មៅទឹកកក រសជាតិខ្លាំង ស្រស់ស្រាយ ល្អបំផុតសម្រាប់ថ្ងៃក្ដៅ។",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p6",
    nameKm: "កាហ្វេទឹកដោះកក",
    nameEn: "Iced Milk Coffee",
    category: "cold",
    categoryKm: "កាហ្វេត្រជាក់",
    price: 2.5,
    rating: 4.9,
    badge: "លក់ដាច់",
    description: "The street-style favourite: strong coffee, sweet condensed milk, ice.",
    descriptionKm: "មុខម្ហូបផ្លូវដែលគេចូលចិត្ត៖ កាហ្វេខ្លាំង ទឹកដោះផ្អែម និងទឹកកក។",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p7",
    nameKm: "ម៉ូកា",
    nameEn: "Mocha",
    category: "milk",
    categoryKm: "កាហ្វេទឹកដោះ",
    price: 3.0,
    rating: 4.7,
    description: "Chocolate meets espresso for a decadent, velvety experience.",
    descriptionKm: "សូកូឡាជួបអេស្ព្រេសសូ — បទពិសោធរសជាតិប្លែក។",
    image: "https://images.unsplash.com/photo-1511389026070-a3b6105e2d7d?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p8",
    nameKm: "គ្រាប់កាហ្វេមណ្ឌលគិរី",
    nameEn: "Mondulkiri Beans 250g",
    category: "bean",
    categoryKm: "គ្រាប់កាហ្វេ",
    price: 8.5,
    rating: 5.0,
    badge: "ប្រណិត",
    description:
      "Single-origin Arabica beans grown in the highlands of Mondulkiri, Cambodia.",
    descriptionKm:
      "គ្រាប់កាហ្វេអារ៉ាប៊ីកាដាំនៅខេត្តមណ្ឌលគិរី រសជាតិក្រអូប ផ្អែម និងបរិសុទ្ធ។",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p9",
    nameKm: "កាហ្វេរ៉ូបាស្តា",
    nameEn: "Robusta Beans 500g",
    category: "bean",
    categoryKm: "គ្រាប់កាហ្វេ",
    price: 12.0,
    rating: 4.6,
    description: "Strong, full-bodied Robusta beans roasted in small batches.",
    descriptionKm: "គ្រាប់រ៉ូបាស្តាខ្លាំង រសជាតិពេញលេញ ឆ្លាក់ជាបាច់តូច។",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p10",
    nameKm: "ម៉ាកាតូ",
    nameEn: "Caramel Macchiato",
    category: "milk",
    categoryKm: "កាហ្វេទឹកដោះ",
    price: 3.25,
    rating: 4.8,
    description: "Espresso, vanilla milk and a swirl of caramel.",
    descriptionKm: "អេស្ព្រេសសូ ទឹកដោះវ៉ានីឡា និងសុីរ៉ូកាមែល។",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p11",
    nameKm: "អាហ្វូហ្គាតូ",
    nameEn: "Affogato",
    category: "espresso",
    categoryKm: "អេស្ព្រេសសូ",
    price: 3.5,
    rating: 4.7,
    description: "Vanilla gelato 'drowned' in a hot shot of espresso.",
    descriptionKm: "ការ៉េមវ៉ានីឡា 'លង់' ក្នុងអេស្ព្រេសសូក្ដៅ។",
    image: "https://images.unsplash.com/photo-1511389026070-a3b6105e2d7d?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: "p12",
    nameKm: "កាហ្វេខ្មែរទឹកដោះកក",
    nameEn: "Khmer Iced Latte",
    category: "khmer",
    categoryKm: "កាហ្វេខ្មែរ",
    price: 2.25,
    rating: 4.9,
    badge: "ល្បីបំផុត",
    description: "Sweet, creamy, ice-cold Cambodian street coffee in a tall glass.",
    descriptionKm: "កាហ្វេខ្មែរផ្លូវ ផ្អែម ក្រែម និងត្រជាក់ ក្នុងកែវខ្ពស់។",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop&auto=format",
  },
];
