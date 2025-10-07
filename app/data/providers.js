const providers = [
  {
    id: 'p1',
    name: 'Meena Devi',
    location: 'Chennai, TN',
    bio: 'Expert in hand and pearl embroidery with 8 years of experience.',
    rating: 4.8,
    categoryId: 'embroidery',
    subservices: ['Hand embroidery','Pearl embroidery'],
    portfolio: [
      { title: 'Hand-embroidered blouse', price: 1200 },
      { title: 'Pearl-embroidery clutch', price: 800 }
    ]
  },
  {
    id: 'p2',
    name: 'Sowmya Kitchens',
    location: 'Bengaluru, KA',
    bio: 'Home-cooked South and North Indian meals. Healthy and tasty.',
    rating: 4.6,
    categoryId: 'home-food',
    subservices: ['South-indian','North-indian'],
    portfolio: [
      { title: 'Sambar & Rice meal', price: 250 },
      { title: 'Masala dosa combo', price: 120 }
    ]
  }
]

export default providers
