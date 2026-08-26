import type { SidebarsConfig } from "@docusaurus/plugin-content-docs"

const sidebars: SidebarsConfig = {
  manual: [
    "intro",
    {
      type: "category",
      label: "Compra de pasajes",
      items: ["venta-publica"],
    },
    {
      type: "category",
      label: "Backoffice",
      items: [
        "backoffice",
        "operaciones",
        "transporte",
        "inventario",
        "facturacion",
        "configuracion",
      ],
    },
    "faq",
  ],
}

export default sidebars
