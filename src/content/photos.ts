import type { Photo } from "./types";

import armsCrossed from "@/assets/artist/arms-crossed.jpg";
import seated from "@/assets/artist/seated.jpg";
import portrait1 from "@/assets/artist/portrait-1.jpg";
import cap from "@/assets/artist/cap.jpg";
import schiele from "@/assets/artist/schiele.jpg";
import atWork from "@/assets/artist/at-work.jpg";
import sketchbook from "@/assets/artist/sketchbook.jpg";

import carWall from "@/assets/studio/car-wall.jpg";
import greatness from "@/assets/studio/greatness.jpg";
import tuxedo from "@/assets/studio/tuxedo-diptych.jpg";
import twoPaintings from "@/assets/studio/two-paintings.jpg";
import brushFamily from "@/assets/studio/brush-family.jpg";
import bwPainting from "@/assets/studio/bw-painting.jpg";
import bwHand from "@/assets/studio/bw-hand.jpg";

import faceCollage from "@/assets/details/face-collage.jpg";
import blueEyes from "@/assets/details/blue-eyes.jpg";
import crosswordTie from "@/assets/details/crossword-tie.jpg";
import collageNews from "@/assets/details/collage-news.jpg";
import headGreen from "@/assets/details/head-green.jpg";
import pinkBlue from "@/assets/details/pink-blue.jpg";
import torsoGreen from "@/assets/details/torso-green.jpg";
import teal from "@/assets/details/teal.jpg";

import kigaliValley from "@/assets/places/kigali-valley.jpg";
import galleryPink from "@/assets/places/gallery-pink-portrait.jpg";

export const portraits = {
  armsCrossed: { image: armsCrossed, alt: "Hirwa Bless with arms crossed, seated in front of one of his large family paintings." },
  seated: { image: seated, alt: "Hirwa Bless seated in a checked shirt in the studio." },
  portrait1: { image: portrait1, alt: "Hirwa Bless in a white T-shirt in front of a pink portrait." },
  cap: { image: cap, alt: "Hirwa Bless in a cap in front of a pink portrait." },
  schiele: { image: schiele, alt: "Hirwa Bless holding an Egon Schiele book in front of his face." },
} satisfies Record<string, Photo>;

export const studio: Photo[] = [
  { image: atWork, alt: "The artist painting a portrait of a woman on a green ground.", caption: "At work" },
  { image: carWall, alt: "Studio wall with a painting of a man beside a black car, a desk and laptop in front.", caption: "The studio, Kigali" },
  { image: bwPainting, alt: "Black and white photo of the artist working on a woman's portrait." },
  { image: greatness, alt: "The word GREATNESS spray-painted in red on a paint-spattered studio wall.", caption: "Studio wall" },
  { image: tuxedo, alt: "Studio corner with a painting of a seated man in a tuxedo." },
  { image: brushFamily, alt: "A brush held up in front of a family painting in progress.", caption: "Work in progress" },
  { image: sketchbook, alt: "The artist sitting with a sketchbook in front of a canvas." },
  { image: twoPaintings, alt: "Two paintings meeting in the corner of the studio." },
  { image: bwHand, alt: "Black and white close-up of a hand holding a brush to the canvas." },
];

export const details: Photo[] = [
  { image: faceCollage, alt: "Detail: a face built from paint and collaged newsprint." },
  { image: crosswordTie, alt: "Detail: a crossword grid collaged into a painted tie." },
  { image: blueEyes, alt: "Detail: blue eyes in a thickly painted face." },
  { image: collageNews, alt: "Detail: a collaged newspaper photograph inside a painting." },
  { image: headGreen, alt: "Detail: a head against green and blue." },
  { image: pinkBlue, alt: "Detail: pink ground meeting dark blue with a small orange square." },
  { image: torsoGreen, alt: "Detail: a painted torso with green and orange marks." },
  { image: teal, alt: "Detail: layered teal and blue brushwork." },
];

export const places = {
  kigaliValley: { image: kigaliValley, alt: "A green valley and terraced hills outside Kigali under a cloudy sky." },
  gallery: { image: galleryPink, alt: "A visitor walks past a pink portrait hung alone on a white gallery wall." },
} satisfies Record<string, Photo>;

export const studioVideo = {
  src: "/media/studio-loop.mp4",
  poster: "/media/studio-loop.jpg",
  label: "Short clip of the artist painting a large, brightly coloured canvas.",
};
