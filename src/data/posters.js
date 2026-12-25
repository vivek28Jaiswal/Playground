// 28 unique editorial & lookbook posters: 10 local + 18 verified Unsplash fashion model photos
export const POSTER_IMAGES = [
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
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1562572159-4efc207f5aff?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1506634572416-48cdfe530110?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1742319691957-d7b239fa95ee?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1662565059069-ab0836ce5e36?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1583724980583-b363cd005368?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1687788923950-77822fa75e04?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1700455462279-b417d3909395?auto=format&fit=crop&w=900&h=1200&q=80',
  'https://images.unsplash.com/photo-1574013452070-94fa88bc5ddd?auto=format&fit=crop&w=900&h=1200&q=80',
]

export function getPosterDetail(index) {
  return {
    image: POSTER_IMAGES[index] ?? POSTER_IMAGES[0],
    title: 'Visual Playground',
    descriptionLines: [
      'An exploration of imagery, movement, and interaction.',
      'A collection of visuals brought together through playful',
      'layouts, smooth transitions, and unexpected compositions.',
    ],
    category: 'Creative Experiment',
    services: 'Art Direction, Interaction Design',
    year: '2026',
  }
}
