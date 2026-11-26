import { createFileRoute } from "@tanstack/react-router";
import { Storefront } from "@/components/storefront";
import { STORE_CONFIG } from "@/config/store.config";

const pageTitle = `${STORE_CONFIG.name} | Calçados Femininos e Masculinos, Roupas e Acessórios`;
const pageDescription =
  "Calçados femininos e masculinos, moda feminina e acessórios selecionados. Monte sua sacola online e finalize seu pedido direto pelo WhatsApp!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:site_name", content: STORE_CONFIG.name },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:image", content: "/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: pageTitle },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: "/og-image.png" },
    ],
  }),
  component: Storefront,
});
