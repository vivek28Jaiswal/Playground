// Local poster images (img1 - img11, repeated to fill the 24-card 3D ring)
const BASE_POSTERS = [
  '/posters/img1.jpeg',
  '/posters/img2.jpeg',
  '/posters/img3.jpeg',
  '/posters/img4.jpeg',
  '/posters/img5.jpeg',
  '/posters/img7.jpeg',
  '/posters/img8.jpeg',
  '/posters/img9.jpeg',
  '/posters/img10.jpeg',
  '/posters/img11.jpeg',
]

export const POSTER_IMAGES = Array.from(
  { length: 28 },
  (_, i) => BASE_POSTERS[i % BASE_POSTERS.length]
)
