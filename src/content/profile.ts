/** Language-independent facts. Every human-readable string lives in the dictionaries. */
export const profile = {
  name: "Ana María Gómez Rivera",
  shortName: "Ana María Gómez",
  email: "anamariagomezrivera4@gmail.com",
  /** The LinkedIn button is hidden while this is empty. */
  linkedin: "https://www.linkedin.com/in/anagomezrivera10",
  cv: "/assets/docs/cv-ana-maria-gomez-rivera.pdf",
  photo: {
    src: "/assets/images/ana-maria-gomez-rivera.jpg",
    width: 903,
    height: 1200,
  },
} as const;

export const certificateImage = {
  src: "/assets/docs/certificado-diplomado-derecho-tributario.webp",
  width: 1400,
  height: 989,
} as const;
