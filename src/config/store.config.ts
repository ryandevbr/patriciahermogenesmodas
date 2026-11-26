export type StoreNiche = "moda" | "acessorios" | "calcados";

export interface PhysicalStoreConfig {
  active: boolean;
  title: string;
  address: string;
  cityState: string;
  mapsQuery: string;
}

export interface StoreThemeConfig {
  primary: string;
  primaryHover: string;
  secondary: string;
  background: string;
  surface: string;
  foreground: string;
  mutedForeground: string;
}

export interface StoreHeroConfig {
  badge: string;
  title: string;
  subtitle: string;
}

export interface StoreConfig {
  name: string;
  niche: StoreNiche;
  whatsapp: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  physicalStore?: PhysicalStoreConfig | undefined;
  theme: StoreThemeConfig;
  hero: StoreHeroConfig;
  defaultAnnouncement: string;
  tagline?: string;
  aboutTitle?: string;
  aboutText?: string;
}

/**
 * Configuração central White-Label da loja.
 * Altere apenas este arquivo para adaptar nome, nicho ("moda", "acessorios" ou "calcados"),
 * contatos, loja física, paleta de cores e textos principais.
 */
export const STORE_CONFIG: StoreConfig = {
  name: "Patrícia Hermógenes Modas",
  niche: "calcados", // "moda" | "acessorios" | "calcados"
  whatsapp: "5531988205293",
  whatsappDisplay: "(31) 98820-5293",
  instagramHandle: "@patriciahermogenesmodas",
  instagramUrl: "https://www.instagram.com/patriciahermogenesmodas/",
  physicalStore: {
    active: false,
    title: "",
    address: "",
    cityState: "",
    mapsQuery: "",
  },
  theme: {
    primary: "#8B6239",
    primaryHover: "#734F2D",
    secondary: "#D6B3AD",
    background: "#FBF8F7",
    surface: "#F4ECEA",
    foreground: "#2C221E",
    mutedForeground: "#6E5D56",
  },
  hero: {
    badge: "CALÇADOS FEMININOS E MASCULINOS • MODA & ACESSÓRIOS",
    title: "Estilo e conforto em cada passo do seu dia.",
    subtitle:
      "Calçados femininos e masculinos, roupas e acessórios selecionados com atendimento personalizado pelo WhatsApp e envio para você.",
  },
  defaultAnnouncement:
    "Novidades em calçados femininos e masculinos, roupas e acessórios • Peça pelo WhatsApp!",
  tagline: "Calçados femininos e masculinos, moda feminina e acessórios selecionados para você.",
  aboutTitle: "Estilo e conforto para acompanhar cada passo.",
  aboutText:
    "Acreditamos que cada detalhe traduz a sua essência. Nossa curadoria reúne calçados femininos e masculinos, roupas femininas e acessórios com qualidade, conforto e atendimento personalizado pelo WhatsApp, em operação 100% online com envio direto para você.",
};

export const CALCADOS_QUICK_SIZES = [
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "PP",
  "P",
  "M",
  "G",
  "GG",
  "Tamanho Único",
] as const;

export const MODA_QUICK_SIZES = [
  "PP",
  "P",
  "M",
  "G",
  "GG",
  "Tamanho Único",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
] as const;

export function getQuickSizes(niche: StoreNiche = STORE_CONFIG.niche): readonly string[] {
  return niche === "calcados" ? CALCADOS_QUICK_SIZES : MODA_QUICK_SIZES;
}

export const QUICK_SIZES: readonly string[] = getQuickSizes(STORE_CONFIG.niche);

export const NICHE_CATALOG_DEFAULTS: Record<
  StoreNiche,
  { readonly categories: readonly string[]; readonly materials: readonly string[] }
> = {
  acessorios: {
    categories: ["Anéis", "Colares", "Brincos", "Pulseiras", "Tornozeleiras", "Conjuntos"],
    materials: ["Prata 925", "Semijoia"],
  },
  moda: {
    categories: [
      "Vestidos",
      "Conjuntos",
      "Blusas & Croppeds",
      "Calças",
      "Shorts & Saias",
      "Macaquinhos & Macacões",
      "Calçados",
      "Acessórios",
    ],
    materials: [
      "Alfaiataria",
      "Linho",
      "Viscolinho",
      "Algodão",
      "Crepe",
      "Canelado",
      "Jeans",
      "Tricot",
      "Couro Sintético",
      "Semijoia / Bijuteria",
    ],
  },
  calcados: {
    categories: [
      "Sandálias & Rasteiras",
      "Saltos & Scarpins",
      "Tênis Feminino",
      "Tênis Masculino",
      "Sapatos & Mocassins",
      "Botas & Coturnos",
      "Chinelos & Papetes",
      "Moda Feminina",
      "Acessórios & Bolsas",
    ],
    materials: [
      "Couro Legítimo",
      "Couro Sintético",
      "Napa",
      "Camurça",
      "Verniz",
      "Nobuck",
      "Lona / Knit",
      "Alfaiataria",
      "Linho",
      "Algodão",
      "Jeans",
    ],
  },
};

export const NICHE_DEFAULT_CATEGORIES: Record<StoreNiche, readonly string[]> = {
  acessorios: NICHE_CATALOG_DEFAULTS.acessorios.categories,
  moda: NICHE_CATALOG_DEFAULTS.moda.categories,
  calcados: NICHE_CATALOG_DEFAULTS.calcados.categories,
};

export const NICHE_DEFAULT_MATERIALS: Record<StoreNiche, readonly string[]> = {
  acessorios: NICHE_CATALOG_DEFAULTS.acessorios.materials,
  moda: NICHE_CATALOG_DEFAULTS.moda.materials,
  calcados: NICHE_CATALOG_DEFAULTS.calcados.materials,
};

export function isFashionNiche(niche: StoreNiche = STORE_CONFIG.niche): boolean {
  return niche === "moda";
}

export function isFootwearNiche(niche: StoreNiche = STORE_CONFIG.niche): boolean {
  return niche === "calcados";
}

export function supportsSizesNiche(niche: StoreNiche = STORE_CONFIG.niche): boolean {
  return niche === "moda" || niche === "calcados";
}

export function getNicheDisplayLabel(niche: StoreNiche = STORE_CONFIG.niche): string {
  if (niche === "calcados") return "Calçados, Moda & Acessórios";
  if (niche === "moda") return "Moda Feminina";
  return "Acessórios & Semijoias";
}

export function getMaterialLabel(
  niche: StoreNiche = STORE_CONFIG.niche,
): "Tecido" | "Material / Tecido" | "Material" {
  if (niche === "moda") return "Tecido";
  if (niche === "calcados") return "Material / Tecido";
  return "Material";
}

export function getMaterialLabelPlural(
  niche: StoreNiche = STORE_CONFIG.niche,
): "Tecidos" | "Materiais / Tecidos" | "Materiais" {
  if (niche === "moda") return "Tecidos";
  if (niche === "calcados") return "Materiais / Tecidos";
  return "Materiais";
}

export function getWhatsappUrl(
  message?: string,
  whatsappNumber: string = STORE_CONFIG.whatsapp,
): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function hasActivePhysicalStore(config: StoreConfig = STORE_CONFIG): boolean {
  return Boolean(config.physicalStore?.active);
}

export function getPhysicalStoreMapsUrl(store: PhysicalStoreConfig): string {
  const query = store.mapsQuery.trim() || `${store.address}, ${store.cityState}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getDefaultBannerAlt(storeName: string = STORE_CONFIG.name): string {
  return `Banner ${storeName}`;
}

export function getStoreThemeVariables(theme: StoreThemeConfig): Record<string, string> {
  return {
    "--primary": theme.primary,
    "--primary-hover": theme.primaryHover,
    "--secondary": theme.secondary,
    "--accent": theme.secondary,
    "--background": theme.background,
    "--card": theme.background,
    "--popover": theme.background,
    "--surface": theme.surface,
    "--muted": theme.surface,
    "--foreground": theme.foreground,
    "--card-foreground": theme.foreground,
    "--popover-foreground": theme.foreground,
    "--secondary-foreground": theme.foreground,
    "--accent-foreground": theme.foreground,
    "--muted-foreground": theme.mutedForeground,
    "--ring": theme.primary,
  };
}

export function buildRootThemeCss(theme: StoreThemeConfig = STORE_CONFIG.theme): string {
  const entries = Object.entries(getStoreThemeVariables(theme))
    .map(([key, value]) => `${key}:${value};`)
    .join("");
  return `:root{${entries}}`;
}

export function applyStoreTheme(
  theme: StoreThemeConfig = STORE_CONFIG.theme,
  storeName: string = STORE_CONFIG.name,
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const [variable, value] of Object.entries(getStoreThemeVariables(theme))) {
    root.style.setProperty(variable, value);
  }
  if (!document.title.trim()) {
    document.title = storeName;
  }
}

export function toggleQuickSize(
  currentSizes: string[],
  size: string,
  niche: StoreNiche = STORE_CONFIG.niche,
): string[] {
  const exists = currentSizes.includes(size);
  const next = exists ? currentSizes.filter((item) => item !== size) : [...currentSizes, size];
  const orderIndex = new Map<string, number>(
    getQuickSizes(niche).map((label, index) => [label, index]),
  );
  return [...next].sort((a, b) => {
    const idxA = orderIndex.get(a);
    const idxB = orderIndex.get(b);
    if (idxA !== undefined && idxB !== undefined) return idxA - idxB;
    if (idxA !== undefined) return -1;
    if (idxB !== undefined) return 1;
    return a.localeCompare(b, "pt-BR");
  });
}
