import {
  NICHE_DEFAULT_CATEGORIES,
  NICHE_DEFAULT_MATERIALS,
  STORE_CONFIG,
  getDefaultBannerAlt,
  getMaterialLabel,
  isFashionNiche,
  isFootwearNiche,
} from "@/config/store.config";
import type {
  AdminProfile,
  Banner,
  CartItem,
  Coupon,
  Product,
  ProductCharacteristic,
  PromoCtaType,
  StoreAnnouncement,
  StoreData,
  StorePromotion,
  StoreSettings,
} from "@/types";

export type {
  AdminProfile,
  Banner,
  CartItem,
  Coupon,
  Product,
  ProductCharacteristic,
  PromoCtaType,
  StoreAnnouncement,
  StoreData,
  StorePromotion,
  StoreSettings,
};

export const defaultPromotion: StorePromotion = {
  promo_active: false,
  promo_badge: "CAMPANHA ESPECIAL",
  promo_title: "",
  promo_description: "",
  promo_highlight: "",
  promo_cta_label: "Aproveitar promoção",
  promo_cta_type: "vitrine",
};

export const emptyStoreData: StoreData = {
  products: [],
  coupons: [],
  banners: [],
  announcement: { active: false, text: "", link: "#vitrine" },
  promotion: { ...defaultPromotion },
  profile: { name: "Administradora", email: "", avatar: "" },
};

const isModa = isFashionNiche();
const isCalcados = isFootwearNiche();

const names = isCalcados
  ? [
      "Sandália Salto Bloco Napa Rosé",
      "Tênis Masculino Couro Casual",
      "Scarpin Clássico Verniz Nude",
      "Tênis Feminino Knit Conforto",
      "Mocassim Couro Legítimo Caramelo",
      "Bota Coturno Tratorado Preto",
      "Papete Anatômica Tiras Douradas",
      "Rasteira Minimalista Napa Off-White",
      "Sapato Social Masculino Couro",
      "Vestido Midi Linho Natural",
      "Bolsa Tiracolo Couro Sintético",
      "Conjunto Alfaiataria Essencial",
    ]
  : isModa
    ? [
        "Vestido Midi Linho Natural",
        "Conjunto Alfaiataria Essencial",
        "Blusa Tricot Gola Alta",
        "Calça Pantalona Viscolinho",
        "Cropped Canelado Decote Reto",
        "Saia Midi Crepe Fluido",
        "Macacão Longo Alfaiataria",
        "Vestido Curto Algodão Leve",
        "Short Alfaiataria Cintura Alta",
        "Sandália Salto Bloco Rosé",
        "Bolsa Tiracolo Matelassê",
        "Brinco Argola Orgânica Dourada",
      ]
    : [
        "Argola Dourada Essencial",
        "Colar Coração em Prata",
        "Colar Duplo Pérola",
        "Anel Solitário em Prata",
        "Pulseira Riviera Dourada",
        "Argola Delicada em Prata",
        "Colar Sol Dourado",
        "Pulseira Coração em Prata",
        "Brinco Pérola Clássica",
        "Anel Abraço em Prata",
        "Conjunto Pérola Dourado",
        "Colar Estrela em Prata",
      ];

const categories = isCalcados
  ? [
      "Sandálias & Rasteiras",
      "Tênis Masculino",
      "Saltos & Scarpins",
      "Tênis Feminino",
      "Sapatos & Mocassins",
      "Botas & Coturnos",
      "Chinelos & Papetes",
      "Sandálias & Rasteiras",
      "Sapatos & Mocassins",
      "Moda Feminina",
      "Acessórios & Bolsas",
      "Moda Feminina",
    ]
  : isModa
    ? [
        "Vestidos",
        "Conjuntos",
        "Blusas & Croppeds",
        "Calças",
        "Blusas & Croppeds",
        "Shorts & Saias",
        "Macaquinhos & Macacões",
        "Vestidos",
        "Shorts & Saias",
        "Calçados",
        "Acessórios",
        "Acessórios",
      ]
    : [
        "Brincos",
        "Colares",
        "Colares",
        "Anéis",
        "Pulseiras",
        "Brincos",
        "Colares",
        "Pulseiras",
        "Brincos",
        "Anéis",
        "Conjuntos",
        "Colares",
      ];

const calcadosMaterials = [
  "Napa",
  "Couro Legítimo",
  "Verniz",
  "Lona / Knit",
  "Couro Legítimo",
  "Couro Sintético",
  "Napa",
  "Napa",
  "Couro Legítimo",
  "Linho",
  "Couro Sintético",
  "Alfaiataria",
];

const modaMaterials = [
  "Linho",
  "Alfaiataria",
  "Tricot",
  "Viscolinho",
  "Canelado",
  "Crepe",
  "Alfaiataria",
  "Algodão",
  "Alfaiataria",
  "Couro Sintético",
  "Couro Sintético",
  "Semijoia / Bijuteria",
];

const prices = [69.9, 89.9, 119.9, 99.9, 149.9, 59.9, 79.9, 89.9, 39.9, 69.9, 189.9, 99.9];

const defaultBannerAlt = getDefaultBannerAlt();
const materialLabel = getMaterialLabel();

export const initialData: StoreData = {
  products: names.map((name, i) => {
    const itemMaterial = isCalcados
      ? (calcadosMaterials[i] ?? "Couro Sintético")
      : isModa
        ? (modaMaterials[i] ?? "Alfaiataria")
        : [1, 3, 5, 7, 9, 11].includes(i)
          ? "Prata 925"
          : "Semijoia";

    const itemSizes = isCalcados
      ? [1, 4, 8].includes(i)
        ? ["39", "40", "41", "42", "43"]
        : i === 10
          ? []
          : [9, 11].includes(i)
            ? ["P", "M", "G"]
            : ["35", "36", "37", "38", "39"]
      : isModa
        ? i === 9
          ? ["35", "36", "37", "38"]
          : i >= 10
            ? []
            : ["P", "M", "G"]
        : [];

    return {
      id: `item-${i + 1}`,
      name,
      sku: `SKU${String(i + 1).padStart(3, "0")}`,
      category: categories[i] ?? (isCalcados ? "Sandálias & Rasteiras" : isModa ? "Vestidos" : "Colares"),
      material: itemMaterial,
      price: prices[i] ?? 69.9,
      sale_price: Number(((prices[i] ?? 69.9) * 0.8).toFixed(2)),
      is_on_sale: [0, 4, 10].includes(i),
      sale_label: "",
      image_url: "/logo.png",
      description: isCalcados
        ? "Acabamento refinado, palmilha confortável e design versátil pensados para acompanhar sua rotina e ocasiões especiais com elegância."
        : isModa
          ? "Peça de modelagem elegante e caimento impecável, pensada para acompanhar sua rotina com conforto e sofisticação em diversas ocasiões."
          : "Um toque de delicadeza para acompanhar seus melhores momentos. Uma peça selecionada com carinho, perfeita para compor looks e presentear alguém especial.",
      active: true,
      featured: i < 4,
      in_stock: i !== 9,
      sizes: itemSizes,
      characteristics: isCalcados
        ? [
            { attribute: "Material", value: itemMaterial },
            { attribute: "Conforto", value: "Palmilha macia e ajuste anatômico" },
            { attribute: "Ocasião", value: "Dia a dia e eventos" },
          ]
        : isModa
          ? [
              { attribute: materialLabel, value: itemMaterial },
              { attribute: "Caimento", value: "Confortável e estruturado" },
              { attribute: "Ocasião", value: "Dia a dia e eventos" },
            ]
          : [
              {
                attribute: materialLabel,
                value: [1, 3, 5, 7, 9, 11].includes(i) ? "Prata 925" : "Banho de ouro 18k",
              },
              { attribute: "Acabamento", value: "Polido" },
              { attribute: "Detalhes", value: "Design delicado" },
            ],
    };
  }),
  coupons: [
    {
      id: "first",
      code: "PRIMEIRACOMPRA",
      type: "percent",
      value: 10,
      min_order_value: 0,
      expires_at: "",
      active: true,
      allow_on_sale: false,
    },
    {
      id: "fixed",
      code: "BEMVINDA15",
      type: "fixed",
      value: 15,
      min_order_value: 120,
      expires_at: "",
      active: true,
      allow_on_sale: true,
    },
  ],
  banners: [
    {
      id: "b1",
      image_url: "/logo.png",
      alt: defaultBannerAlt,
      active: true,
      filter: "",
    },
    {
      id: "b2",
      image_url: "/logo.png",
      alt: defaultBannerAlt,
      active: true,
      filter: isCalcados ? "Sandálias & Rasteiras" : isModa ? "Vestidos" : "Semijoias",
    },
    {
      id: "b3",
      image_url: "/logo.png",
      alt: defaultBannerAlt,
      active: true,
      filter: isCalcados ? "Tênis Masculino" : isModa ? "Conjuntos" : "Prata 925",
    },
  ],
  announcement: {
    active: true,
    text: STORE_CONFIG.defaultAnnouncement,
    link: "#vitrine",
  },
  promotion: { ...defaultPromotion },
  profile: { name: "Administradora", email: "", avatar: "" },
};

export const DEFAULT_CATEGORIES = NICHE_DEFAULT_CATEGORIES[STORE_CONFIG.niche];
export const DEFAULT_MATERIALS = NICHE_DEFAULT_MATERIALS[STORE_CONFIG.niche];
export const categoriesList: string[] = [...DEFAULT_CATEGORIES];
export const materialsList: string[] = [...DEFAULT_MATERIALS];

export const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const priceOf = (p: Product) => (p.is_on_sale ? p.sale_price : p.price);
