import type { StaticImageData } from "next/image";
import g01 from "@/assets/guests/g01.jpg";
import g02 from "@/assets/guests/g02.jpg";
import g03 from "@/assets/guests/g03.jpg";
import g04 from "@/assets/guests/g04.jpg";
import g05 from "@/assets/guests/g05.jpg";
import g07 from "@/assets/guests/g07.jpg";
import g09 from "@/assets/guests/g09.jpg";
import g10 from "@/assets/guests/g10.jpg";
import g11 from "@/assets/guests/g11.jpg";
import g12 from "@/assets/guests/g12.jpg";
import g13 from "@/assets/guests/g13.jpg";
import g14 from "@/assets/guests/g14.jpg";
import g16 from "@/assets/guests/g16.jpg";
import g18 from "@/assets/guests/g18.jpg";
import g22 from "@/assets/guests/g22.jpg";
import g25 from "@/assets/guests/g25.jpg";
import g31 from "@/assets/guests/g31.jpg";
import g33 from "@/assets/guests/g33.jpg";
import g35 from "@/assets/guests/g35.jpg";
import g36 from "@/assets/guests/g36.jpg";
import g38 from "@/assets/guests/g38.jpg";
import g39 from "@/assets/guests/g39.jpg";
import g40 from "@/assets/guests/g40.jpg";
import g41 from "@/assets/guests/g41.jpg";

/**
 * Our own photographs from sessions at the Taj Mahal. Shared with the owner's permission.
 * Photos of children are deliberately left out. Before using a photo in ads or social posts,
 * confirm the people in it agreed to that use.
 */
export interface GuestPhoto { id: string; src: StaticImageData; alt: string; kind: "couple" | "portrait" | "group" | "scene" | "outfit" }

export const guestPhotos: GuestPhoto[] = [
  { id: "g01", src: g01, alt: "Five women in bright saris walking towards the Taj Mahal", kind: "scene" },
  { id: "g02", src: g02, alt: "The Taj Mahal mirrored in the long reflecting pool", kind: "scene" },
  { id: "g03", src: g03, alt: "A visitor standing in white by the reflecting pool at the Taj Mahal", kind: "portrait" },
  { id: "g04", src: g04, alt: "A couple in cream and saffron posing in a red sandstone arcade", kind: "couple" },
  { id: "g05", src: g05, alt: "A couple posing together on the lawn with the Taj Mahal behind them", kind: "couple" },
  { id: "g07", src: g07, alt: "A couple in red and white posing in front of the Taj Mahal", kind: "couple" },
  { id: "g09", src: g09, alt: "A proposal at the reflecting pool of the Taj Mahal", kind: "couple" },
  { id: "g10", src: g10, alt: "A couple dancing beside the reflecting pool", kind: "couple" },
  { id: "g11", src: g11, alt: "A couple in silhouette walking hand in hand through a sandstone arch, reflected in a puddle", kind: "couple" },
  { id: "g12", src: g12, alt: "Three travellers on the Taj Mahal lawns after their tour", kind: "group" },
  { id: "g13", src: g13, alt: "Three guests smiling on the Taj Mahal lawns", kind: "group" },
  { id: "g14", src: g14, alt: "A traveller in sunglasses and a teal scarf smiling in warm light", kind: "portrait" },
  { id: "g16", src: g16, alt: "A woman in a red outfit seated by the turquoise pool at the Taj Mahal", kind: "portrait" },
  { id: "g18", src: g18, alt: "A couple smiling in front of the Taj Mahal on a clear morning", kind: "couple" },
  { id: "g22", src: g22, alt: "A couple resting on red sandstone steps at the Taj Mahal", kind: "couple" },
  { id: "g25", src: g25, alt: "A couple sharing a quiet moment on the steps of the Taj Mahal complex", kind: "couple" },
  { id: "g31", src: g31, alt: "A woman in an embroidered red lehenga spreading her skirt on the lawn with the Taj Mahal behind", kind: "outfit" },
  { id: "g33", src: g33, alt: "A woman in bridal wear among red flowers with the Taj Mahal in soft haze", kind: "outfit" },
  { id: "g35", src: g35, alt: "Two women in heavy jewellery against the pale dome of the Taj Mahal", kind: "outfit" },
  { id: "g36", src: g36, alt: "Two women in lehengas on the terrace with the Taj Mahal and gardens behind", kind: "outfit" },
  { id: "g38", src: g38, alt: "A seated woman in a patterned lehenga with the Taj Mahal in the distance", kind: "outfit" },
  { id: "g39", src: g39, alt: "A couple in formal dark and gold outfits in a sandstone corridor", kind: "couple" },
  { id: "g40", src: g40, alt: "A couple smiling at each other with the Taj Mahal in morning haze", kind: "couple" },
  { id: "g41", src: g41, alt: "Two guests and a guide with a camera on the Taj Mahal lawns", kind: "group" },
];

export const guestPhoto = (id: string) => guestPhotos.find((p) => p.id === id)!;
