import { Easing } from "remotion";

export const birthdayTheme = {
  room: {
    wall: "#E9D9BD",
    wallLight: "#F4E8D3",
    wood: "#8A5738",
    woodLight: "#BD8758",
    floor: "#9B704D",
    ink: "#242128",
    hoodie: "#E65C3E",
    trousers: "#1E2B49",
    green: "#4F9B68",
    gold: "#F4B936",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
  },
  spring: {
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
} as const;
