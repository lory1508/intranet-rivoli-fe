export const menu = [
  {
    title: "Home",
    icon: "hugeicons:home-06",
    path: "/",
  },
  {
    title: "Applicativi",
    icon: "hugeicons:dialpad-square-01",
    path: "/applicativi",
  },
  {
    title: "Rubrica",
    icon: "hugeicons:contact-01",
    path: "/rubrica",
  },
  {
    title: "News",
    icon: "hugeicons:news",
    path: "/news",
  },
  {
    title: "Bacheca dipendenti",
    icon: "hugeicons:pin",
    path: "/bacheca-dipendenti",
  },
  {
    title: "Avvocatura",
    icon: "hugeicons:justice-scale-02",
    path: "/avvocatura",
    submenu: [
      {
        title: "Tutti gli articoli",
        path: "/avvocatura",
      },
      {
        title: "Appalti ",
        path: "/avvocatura/appalti",
      },
      {
        title: "Urbanistica",
        path: "/avvocatura/urbanistica",
      },
      {
        title: "Risarcimento danno",
        path: "/avvocatura/risarcimento-danno",
      },
      {
        title: "Sanzioni amministrative",
        path: "/avvocatura/sanzioni-amministrative",
      },
      {
        title: "Tributi",
        path: "/avvocatura/tributi",
      },
      {
        title: "Varie",
        path: "/avvocatura/varie",
      },
      {
        title: "Formazione avvocatura",
        path: "/avvocatura/formazione-avvocatura",
      },
    ],
  },
  {
    title: "Modulistica",
    icon: "hugeicons:file-01",
    path: "/modulistica",
    submenu: [
      {
        title: "Tutti gli articoli",
        path: "/modulistica",
      },
      {
        title: "Personale",
        path: "/modulistica/personale",
      },
      {
        title: "Magazzino ",
        path: "/modulistica/magazzino",
      },
      {
        title: "Economato",
        path: "/modulistica/economato",
      },
      {
        title: "Disposizioni Segretario",
        path: "/modulistica/disposizioni-segretario",
      },
    ],
  },
  {
    title: "Manuali",
    icon: "streamline:manual-book",
    path: "/manuali",
  },
  {
    title: "Sicurezza lavoratori",
    icon: "ix:helmet-safety",
    path: "/sicurezza-lavoratori",
  },
  {
    title: "Formazione",
    icon: "hugeicons:graduation-cap",
    path: "/formazione",
  },
  {
    title: "Bacheca RSU",
    icon: "hugeicons:megaphone-02",
    path: "/bacheca-rsu",
  },
];

export const websiteIdentity = {
  name: "Città di Rivoli",
  logo: {
    img: "/Stemma_Rivoli.png",
    alt: "Stemma Rivoli",
  },
  footer: {
    title: "Città di Rivoli",
    address: "Corso Francia 98, 10098, Rivoli",
    phone: {
      label: "Telefono centralino",
      number: "011 951.3300",
    },
    fax: {
      label: "Fax",
      number: "011 951.3399",
    },
    cf: {
      label: "Partita IVA / Codice fiscale",
      number: "00529840019",
    },
    author: "Sistemi Informativi e Archivistici",
  },
};
