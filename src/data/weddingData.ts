import type {
  BannerImage,
  GalleryPhoto,
  TimelineItem,
  EntourageGroup,
  ColorSwatch,
} from "../types";

/* ──────────────────────────────────────────────────────────────
   WEDDING CONTENT CONFIGURATION
   Edit names, dates, venues, entourage, and image paths here.
   Local images live in public/prenup/.
   ────────────────────────────────────────────────────────────── */

export const couple = {
  bride: "Rachelle Murro",
  groom: "Samson Pacatang",
  monogram: "囍",
  tagline: "Two Hearts, One Love. One Beautiful New Beginning.",
  date: "06 February 2027",
  dateEnglish: "February 06, 2027",
  ceremonyStartsAt: "2027-02-06T13:00:00+08:00",
  dayOfWeek: "Saturday",
};

export const welcomeMessage = {
  title: "To Our Dearest Guests,",
  body: `With hearts full of love and gratitude, we cordially invite you to witness the union of two hearts as we begin our forever together.

As the Lunar New Year ushers in prosperity, abundance, and renewed hope, may our marriage likewise blossom into a lifetime of love, harmony, respect, and countless blessings.

May this celebration mark not only the beginning of our life as husband and wife but also the beautiful unfolding of a love story destined to last a lifetime.

Thank you for being a treasured part of our journey. Your presence and blessings will make this cherished occasion all the more extraordinary.

With love and gratitude,
The Bride and Groom`,
  poem: `“Amidst the hues of red and gold,
two hearts unite as one,
beneath a sky filled with hope and promise.”`,
};

// Each original has a smaller copy with the same filename in previews/.
const prenupPhotos = [
  {
    id: "DSC09613",
    alt: "Samson and Rachelle in traditional red attire between red drapes",
  },
  {
    id: "DSC09594",
    alt: "Samson and Rachelle holding baskets of red and peach flowers",
    position: "55%",
  },
  {
    id: "DSC09585",
    alt: "Samson holding a folding fan among baskets of flowers",
    portrait: true,
  },
  {
    id: "DSC09614",
    alt: "Rachelle in a red embroidered gown and gold headdress",
  },
  {
    id: "DSC09656",
    alt: "Rachelle in her white gown beside Samson in a black tuxedo",
    position: "28%",
  },
  {
    id: "DSC09663",
    alt: "Samson and Rachelle standing arm in arm beside a piano",
    position: "34%",
  },
  {
    id: "DSC09670",
    alt: "Rachelle holding her bouquet in front of the arched windows",
    position: "39%",
  },
  {
    id: "DSC09699",
    alt: "Samson adjusting his sunglasses in a vaulted doorway",
    portrait: true,
  },
  {
    id: "DSC09695",
    alt: "Samson and Rachelle leaning in for a kiss under a chandelier",
    portrait: true,
  },
  {
    id: "DSC09675",
    alt: "Samson gazing down at Rachelle in soft window light",
    portrait: true,
    position: "70%",
  },
] as const;

export const galleryPhotos: GalleryPhoto[] = prenupPhotos.map((photo) => ({
  ...photo,
  src: `/prenup/${photo.id}.webp`,
  previewSrc: `/prenup/previews/${photo.id}.webp`,
}));

// Banner crops are independent of the carousel's framing and display order.
function bannerPhoto(
  id: (typeof prenupPhotos)[number]["id"],
  position: string,
) {
  const photo = galleryPhotos.find((item) => item.id === id)!;
  return { ...photo, position };
}

export const banners: BannerImage[] = [
  {
    main: bannerPhoto("DSC09663", "20% 32%"),
    wideSrc: "/prenup/banners/DSC09663.webp",
  },
  {
    main: bannerPhoto("DSC09594", "57% 8%"),
    sides: [
      bannerPhoto("DSC09585", "50% 54%"),
      bannerPhoto("DSC09614", "43% 28%"),
    ],
  },
  {
    main: bannerPhoto("DSC09695", "50% 62%"),
    wideSrc: "/prenup/banners/DSC09695.webp",
  },
];

export const weddingVerse = {
  lines: [
    "So they are no longer two,\nbut one flesh.",
    "Therefore what God has\njoined together",
    "let no one separate.",
  ],
  reference: "Matthew 19:6",
};

export const timeline: TimelineItem[] = [
  {
    id: "assembly",
    time: "12 NN",
    title: "The Gathering of Guests",
    description:
      "A warm welcome as we prepare for this beautiful celebration of love.",
    icon: "assembly",
  },
  {
    id: "ceremony",
    time: "1:00 PM",
    title: "The Sacred Union",
    venueLink: {
      name: "United Pentecostal Church Tubod",
      url: "https://maps.app.goo.gl/FknLevnzUXdpJYjb7?g_st=ic",
    },
    description: "P-Silangan Poblacion Tubod Surigao del Norte",
    icon: "ceremony",
  },
  {
    id: "reception",
    time: "4:30 PM",
    title: "Celebration Reception",
    description: "Poblacion Tubod Gymnasium",
    icon: "reception",
  },
];

export const entourage: EntourageGroup[] = [
  {
    id: "principal",
    title: "Principal Sponsors",
    subtitle: "Ninong and Ninang",
    members: [
      ["Ptr. Leonardo Piedad", "Mrs. Mercedes Piedad"],
      ["Ptr. Carlo Elsisura", "Mrs. Mae Ann Elsisura"],
      ["Mr. Elesio Sajulga", "Mrs. Rachel Sajulga"],
      ["Mr. Luisiano Murro Jr.", "Mrs. Marie Jane Murro"],
      ["Mr. Ronald Murro", "Mrs. Ma. Theresa Murro"],
      ["Eng. Carlo Matilac", "Mrs. Elvissa Matilac"],
      ["Mr. Vicente Montero", "Mrs. Resa Ann Montero"],
      ["Mr. Rogelio Cui", "Mrs. Legaya Cui"],
      ["Mr. Franz Law Lawagon", "Mrs. Romelie Lawagon"],
      ["Mr. Alfonso Senogaya", "Mrs. Evelyn Senogaya"],
      ["Mr. Joel Pacatang", "Mrs. Leonora Pacatang"],
      ["Mr. Agapito Barcos", "Mrs. Vilma Barcos"],
      ["Mr. Medrado Cagampang", "Mrs. Arlina Cagampang"],
      ["Mr. Ronaldo D. Jose", "Mrs. Miriam P. Jose"],
      ["Mr. Concordio Lloren", "Mrs. Marieta Lloren"],
      ["Mr. Leo Alaan", "Mrs. Emmylou Alaan"],
      ["Mr. Samuel Geraldizo", "Mrs. Florena Geraldizo"],
      ["Mr. Jovencio Aliwanag", "Mrs. Brigida Aliwanag"],
      ["Mr. Enesto Odtojan", "Mrs. Nora Odtojan"],
      ["Mr. Ereneo Odtojan", "Mrs. Teodora Odtojan"],
      ["Mr. Ricardo Odtojan", "Mrs. Gelita Odtojan"],
      "Ms. Analyn Bacasnot",
      "Mrs. Decelie Enario",
      "Ms. Fe Pernes",
      "Ms. Verginia Villanueva",
      "Mrs. Josie Bosangilan",
      "Mrs. Merlina Vicente",
      "Mr. Pablo Maglinte",
      "Ms. Guillerma Balondo",
      "Ms. Lolita Miranda",
      "Ms. Arlin Moril",
    ],
  },
  {
    id: "secondary",
    title: "Secondary Sponsors",
    sections: [
      {
        role: "Candle Lighting",
        sponsors: ["Mr. Raian Olaguer", "Mrs. Charmaigne Catherine Olaguer"],
      },
      {
        role: "Veil",
        sponsors: ["Jomarjhon Geraldizo", "Mrs. Jessa Geraldizo"],
      },
      {
        role: "Cord",
        sponsors: ["Mr. Joseph Pacatang", "Floremuel Pacatang"],
      },
    ],
  },
  {
    id: "bridal-party",
    title: "Bridal Party",
    sections: [
      {
        roles: ["Maid of Honor", "Best Man"],
        pairs: [["Dara Kezia Pacatang", "Raul Murro Jr."]],
      },
      {
        roles: ["Bridesmaids", "Groomsmen"],
        pairs: [
          ["Rexie Murro", "James Pimentel"],
          ["Zeah Flor Pacatang", "Zion Paul Llamela"],
          ["Reziah Piedad", "Ammiel Cui"],
          ["Charisse Lloren", "John Philip Geraldizo"],
          ["Zyan Piedad", "Arth Luke Madelo"],
          ["Thressiah Rodriguez", "Jemuel P. Cui"],
          ["Zairah Kieth Pacatang", "Richmond Murro"],
        ],
      },
    ],
  },
  {
    id: "little-entourage",
    title: "Little Entourage",
    sections: [
      {
        roles: ["Little Bride", "Little Groom"],
        pairs: [["Rexia Pimentel", "Jasp Olaguer"]],
      },
      {
        columns: [
          { role: "Bible Bearer", names: ["Ezekiel Senogaya"] },
          { role: "Coin Bearer", names: ["Joash Malate"] },
          { role: "Ring Bearer", names: ["Jid Mc Raign Olaguer"] },
        ],
      },
      {
        columns: [
          {
            role: "Flower Girls",
            names: [
              "Cahra Olaguer",
              "Zannah Riya Pacatang",
              "Scarlet Efren",
              "Cailyn Cañaveras",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ceremony",
    title: "Ceremony & Reception",
    sections: [
      {
        columns: [
          { role: "Master of Ceremonies", names: ["Mrs. Norie Malate"] },
          { role: "Officiating Minister", names: ["Rev. Paterno G. Galos"] },
        ],
      },
      {
        columns: [{ role: "Pianist", names: ["Jhay L. Suan"] }],
      },
      {
        columns: [
          {
            role: "Singers",
            names: [
              "Arth Gabriel Madelo",
              "Emely Lascay",
              "Rhoda Mae Cahagna-an",
              "Romabel Saludo",
            ],
          },
          {
            role: "Usherettes",
            names: [
              "Jamaica Moril",
              "Ethel Joy Galo",
              "Kristine Joy Galo",
              "Moneysha Geraldizo",
              "Jovy Moril",
            ],
          },
        ],
      },
    ],
  },
];

export const dressCode = {
  title: "Dress Code Guidelines",
  theme: "Chinese Formal · Modern Cheongsam / Hanfu accents · Barong Tagalog",
  description:
    "We kindly invite our guests to adorn themselves in elegant formal attire inspired by traditional Chinese and Filipino fashion. We encourage colors that symbolize prosperity, joy, and good fortune, in keeping with the spirit of our celebration.",
  colors: [
    { name: "White", hex: "#FFFFFF" },
    { name: "Gold", hex: "#D4AF37" },
    { name: "Red", hex: "#EF0000" },
    { name: "Burgundy", hex: "#800020" },
  ] as ColorSwatch[],
  avoidNote: `To complement the vibrant and joyful spirit of the celebration, female guests are kindly requested to refrain from wearing plain black or all-white attire and are encouraged to wear red or red with a touch of gold. Male guests are kindly requested to refrain from wearing red, as this color is reserved for the groom. ( We encourage everyone to embrace colors that reflect the beauty, warmth, and festive elegance of this special occasion.)`,
};

export const giftGuide = {
  title: "Gift Guide & Reminders",
  thanks: "Your presence and blessings mean the world to us.",
  angbaoNote:
    "In Chinese tradition, a red envelope (angbao) symbolizes love, good fortune, and prosperity. If you wish to give a gift, we would be grateful for a red envelope or a transfer through GCash or Metrobank.",
  paymentOptions: [
    {
      name: "GCash",
      recipient: "SA***N P.",
      qr: "/gifts/gcash-qr.png",
    },
    {
      name: "Metrobank",
      recipient: "Rachelle · •••• 1062",
      qr: "/gifts/metrobank-qr.png",
    },
  ],
};

export const rsvpCopy = {
  sectionTitle: "RSVP",
  sectionSubtitle: "Ipaalam sa amin kung makakasama ka",
};
