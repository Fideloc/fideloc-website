import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Paramètres du site",
  type: "document",
  groups: [
    { name: "hero", title: "Hero" },
    { name: "howItWorks", title: "Comment ça marche" },
    { name: "footer", title: "Footer" },
    { name: "navigation", title: "Navigation" },
  ],
  fields: [
    defineField({
      name: "companyName",
      title: "Nom de l'entreprise",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slogan",
      title: "Slogan",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "Téléphone",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "serviceArea",
      title: "Zone de service",
      type: "string",
      description: "Ex: Martinique, Fort-de-France et environs",
    }),
    defineField({
      name: "deliveryFeeLabel",
      title: "Libellé forfait livraison",
      type: "string",
      description: "Ex : Livraison & récupération",
    }),
    defineField({
      name: "deliveryFeeText",
      title: "Détail forfait livraison",
      type: "string",
      description: "Ex : Forfait 30 € + 0,90 €/km aller-retour",
    }),
    defineField({
      name: "heroHeadline",
      title: "Titre principal",
      type: "string",
      description: "Première ligne du titre hero",
      group: "hero",
    }),
    defineField({
      name: "heroHeadlineAccent",
      title: "Titre accentué",
      type: "string",
      description: "Mot mis en couleur du titre hero (ex : sans)",
      group: "hero",
    }),
    defineField({
      name: "heroHeadlineStrike",
      title: "Titre barré",
      type: "string",
      description:
        "Mot barré qui suit le titre accentué (ex : l'acheter). Laisser vide pour ne rien barrer.",
      group: "hero",
    }),
    defineField({
      name: "heroDescription",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Paragraphe sous le titre hero",
      group: "hero",
    }),
    defineField({
      name: "heroPrimaryCta",
      title: "Bouton principal",
      type: "string",
      description: "Ex : Voir le catalogue",
      group: "hero",
    }),
    defineField({
      name: "heroSecondaryCta",
      title: "Bouton secondaire",
      type: "string",
      description: "Ex : Demander un devis",
      group: "hero",
    }),
    defineField({
      name: "heroStats",
      title: "Chiffres clés",
      type: "array",
      group: "hero",
      description:
        "Petits chiffres affichés sous les boutons du hero. Laisser vide pour ne rien afficher.",
      validation: (rule) => rule.max(4),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "value",
              title: "Valeur",
              type: "string",
              description: "Ex : 600+, 10, 48h",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              title: "Libellé",
              type: "string",
              description: "Ex : Références, Catégories, Devis garanti",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "value", subtitle: "label" },
          },
        },
      ],
    }),
    defineField({
      name: "howItWorksTitle",
      title: "Titre de la section",
      type: "string",
      description: "Ex : Comment ça marche",
      group: "howItWorks",
    }),
    defineField({
      name: "howItWorksContactLabel",
      title: "Libellé du lien contact",
      type: "string",
      description: "Ex : Nous contacter",
      group: "howItWorks",
    }),
    defineField({
      name: "howItWorksSteps",
      title: "Étapes",
      type: "array",
      group: "howItWorks",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icône",
              type: "string",
              description: "Icône illustrant l'étape",
              options: {
                layout: "dropdown",
                list: [
                  { title: "Recherche / Choisir", value: "search" },
                  { title: "Devis / Document", value: "quote" },
                  { title: "Calendrier", value: "calendar" },
                  { title: "Livraison / Camion", value: "delivery" },
                  { title: "Colis", value: "package" },
                  { title: "Téléphone", value: "phone" },
                  { title: "Localisation", value: "location" },
                  { title: "Horloge / Délai", value: "clock" },
                  { title: "Validé", value: "check" },
                  { title: "Reprise / Retour", value: "return" },
                  { title: "Satisfaction", value: "smile" },
                  { title: "Étincelle", value: "sparkles" },
                ],
              },
            }),
            defineField({
              name: "title",
              title: "Titre",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "icon" },
          },
        },
      ],
    }),
    defineField({
      name: "footerCategoriesLabel",
      title: "En-tête colonne catégories",
      type: "string",
      description: "Ex : Catégories",
      group: "footer",
    }),
    defineField({
      name: "footerCompanyLabel",
      title: "En-tête colonne entreprise",
      type: "string",
      description: "Ex : Entreprise",
      group: "footer",
    }),
    defineField({
      name: "footerLegalLabel",
      title: "En-tête colonne légal",
      type: "string",
      description: "Ex : Légal",
      group: "footer",
    }),
    defineField({
      name: "footerBackToTopLabel",
      title: "Libellé retour en haut",
      type: "string",
      description: "Ex : Retour en haut",
      group: "footer",
    }),
    defineField({
      name: "navigation",
      title: "Navigation",
      type: "array",
      group: "navigation",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Libellé",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "page",
              title: "Page",
              type: "reference",
              to: [{ type: "page" }],
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "string",
              description: "Ex: /produits, /",
            }),
          ],
          validation: (rule) =>
            rule.custom((item) => {
              const obj = item as
                | { page?: { _ref?: string }; url?: string }
                | undefined;
              if (!obj?.page?._ref && !obj?.url) {
                return "Renseignez au moins une page ou une URL";
              }
              return true;
            }),
          preview: {
            select: { title: "label" },
          },
        },
      ],
    }),
    defineField({
      name: "footerLinks",
      title: "Liens du pied de page",
      type: "array",
      group: "navigation",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Libellé",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "page",
              title: "Page",
              type: "reference",
              to: [{ type: "page" }],
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "string",
              description: "Ex: /a-propos, /mentions-legales",
            }),
          ],
          validation: (rule) =>
            rule.custom((item) => {
              const obj = item as
                | { page?: { _ref?: string }; url?: string }
                | undefined;
              if (!obj?.page?._ref && !obj?.url) {
                return "Renseignez au moins une page ou une URL";
              }
              return true;
            }),
          preview: {
            select: { title: "label" },
          },
        },
      ],
    }),
  ],
});
