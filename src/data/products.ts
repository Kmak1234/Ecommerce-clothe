import beltedCoat from '../assets/products/belted-coat.jpg'
import bikerJacket from '../assets/products/biker-jacket.jpg'
import camelWrapCoat from '../assets/products/camel-wrap-coat.jpg'
import chambrayShirt from '../assets/products/chambray-shirt.jpg'
import checkCoat from '../assets/products/check-coat.jpg'
import croppedCardigan from '../assets/products/cropped-cardigan.jpg'
import cuffedTrousers from '../assets/products/cuffed-trousers.jpg'
import dayBackpack from '../assets/products/day-backpack.jpg'
import embroideredBlouse from '../assets/products/embroidered-blouse.jpg'
import fieldJacket from '../assets/products/field-jacket.jpg'
import fringedPoncho from '../assets/products/fringed-poncho.jpg'
import heavyTee from '../assets/products/heavy-tee.jpg'
import leatherTote from '../assets/products/leather-tote.jpg'
import lightBomber from '../assets/products/light-bomber.jpg'
import loopbackSweatshirt from '../assets/products/loopback-sweatshirt.jpg'
import phoneBag from '../assets/products/phone-bag.jpg'
import pleatedSkirt from '../assets/products/pleated-skirt.jpg'
import straightTrousers from '../assets/products/straight-trousers.jpg'
import type { Measurements } from '../fit/fit'

export const categories = {
  outerwear: 'Coats & jackets',
  knitwear: 'Knitwear',
  tops: 'Shirts & tops',
  bottoms: 'Trousers & skirts',
  bags: 'Bags',
} as const

export type Category = keyof typeof categories

export const edits = {
  'smart-chic': 'The Smart Chic',
  'ready-to-go': 'Ready To Go',
} as const

export type Edit = keyof typeof edits

export type Product = {
  slug: string
  name: string
  category: Category
  price: number
  // price before the markdown, only set on sale items
  was?: number
  colour: string
  sizes: string[]
  soldOut?: string[]
  // size M lying flat, in cm. The other sizes are worked out from it
  medium?: Measurements
  image: string
  fabric: string
  description: string
  isNew?: boolean
  edit?: Edit
}

export const ONE_SIZE = 'One size'
export const sizeOrder = ['XS', 'S', 'M', 'L', 'XL']

export const products: Product[] = [
  {
    slug: 'cropped-cardigan',
    name: 'Alpaca Wool Cropped Cardigan',
    category: 'knitwear',
    price: 158,
    colour: 'Oatmeal',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOut: ['XS'],
    medium: { chest: 56, shoulders: 48, sleeve: 52 },
    image: croppedCardigan,
    fabric: '60% alpaca, 40% wool',
    description:
      'A short, boxy cardigan with wide ribbed sleeves and horn-look buttons. The cropped hem sits well over high-waisted trousers.',
    isNew: true,
    edit: 'ready-to-go',
  },
  {
    slug: 'camel-wrap-coat',
    name: 'Camel Wrap Coat',
    category: 'outerwear',
    price: 420,
    colour: 'Camel',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    medium: { chest: 55, shoulders: 43, sleeve: 61 },
    image: camelWrapCoat,
    fabric: '80% wool, 20% polyamide',
    description:
      'Knee length with a wide collar and a tie belt. Cut with enough room in the shoulder for a jumper underneath.',
    isNew: true,
    edit: 'smart-chic',
  },
  {
    slug: 'classic-leather-tote',
    name: 'Classic Leather Tote',
    category: 'bags',
    price: 156,
    colour: 'Tan',
    sizes: [ONE_SIZE],
    image: leatherTote,
    fabric: 'Full-grain leather, cotton lining',
    description:
      'Fits a 14 inch laptop with room to spare. The leather marks and darkens with use, which is the point.',
    isNew: true,
    edit: 'smart-chic',
  },
  {
    slug: 'fringed-poncho',
    name: 'Fringed Open-Knit Poncho',
    category: 'knitwear',
    price: 138,
    colour: 'Ecru',
    sizes: [ONE_SIZE],
    image: fringedPoncho,
    fabric: '100% cotton',
    description:
      'Loose open knit with a V neck and a knotted fringe. Wear it over a plain tee, or a shirt when it gets colder.',
    isNew: true,
    edit: 'ready-to-go',
  },
  {
    slug: 'belted-wool-coat',
    name: 'Wool Cashmere Belted Coat',
    category: 'outerwear',
    price: 398,
    colour: 'Taupe',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOut: ['L'],
    medium: { chest: 52, shoulders: 41, sleeve: 61 },
    image: beltedCoat,
    fabric: '90% wool, 10% cashmere',
    description:
      'A textured coat with a big lapel and a tie belt. The deep front pockets are big enough for gloves and a phone.',
    edit: 'smart-chic',
  },
  {
    slug: 'check-wool-coat',
    name: 'Blackwatch Check Coat',
    category: 'outerwear',
    price: 276,
    was: 345,
    colour: 'Navy check',
    sizes: ['S', 'M', 'L'],
    soldOut: ['S'],
    medium: { chest: 54, shoulders: 43, sleeve: 61 },
    image: checkCoat,
    fabric: '70% wool, 30% polyester',
    description:
      'A straight single-breasted coat in a dark check that reads as plain navy from across the street.',
  },
  {
    slug: 'leather-biker-jacket',
    name: 'Leather Biker Jacket',
    category: 'outerwear',
    price: 480,
    colour: 'Black',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    medium: { chest: 48, shoulders: 39, sleeve: 62 },
    image: bikerJacket,
    fabric: '100% lambskin, viscose lining',
    description:
      'Asymmetric zip, belted hem and three zip pockets. It feels stiff for the first week, then softens to your shape.',
  },
  {
    slug: 'cotton-field-jacket',
    name: 'Cotton Field Jacket',
    category: 'outerwear',
    price: 210,
    colour: 'Olive',
    sizes: ['S', 'M', 'L', 'XL'],
    medium: { chest: 58, shoulders: 47, sleeve: 60 },
    image: fieldJacket,
    fabric: '100% cotton canvas',
    description:
      'Four proper pockets and a drawcord waist. Sized to layer, so take your usual size even over a hoodie.',
    edit: 'ready-to-go',
  },
  {
    slug: 'light-bomber',
    name: 'Light Bomber Jacket',
    category: 'outerwear',
    price: 112,
    was: 160,
    colour: 'Rust',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: ['XL'],
    medium: { chest: 57, shoulders: 46, sleeve: 61 },
    image: lightBomber,
    fabric: '100% recycled nylon',
    description:
      'An unlined bomber with ribbed cuffs and a sleeve pocket. Packs down small enough for a coat pocket.',
  },
  {
    slug: 'loopback-sweatshirt',
    name: 'Loopback Sweatshirt',
    category: 'tops',
    price: 88,
    colour: 'White',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    medium: { chest: 56, shoulders: 52, sleeve: 55 },
    image: loopbackSweatshirt,
    fabric: '100% organic cotton',
    description:
      'Mid-weight loopback cotton with a relaxed body and dropped shoulder. No logo anywhere.',
    edit: 'ready-to-go',
  },
  {
    slug: 'heavy-cotton-tee',
    name: 'Heavy Cotton Tee',
    category: 'tops',
    price: 42,
    colour: 'White',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    medium: { chest: 51, shoulders: 43 },
    image: heavyTee,
    fabric: '100% organic cotton, 220 gsm',
    description:
      'Thick enough that it is not see-through. Pre-washed, so what you try on is what you keep after laundry day.',
  },
  {
    slug: 'embroidered-blouse',
    name: 'Embroidered Camp Blouse',
    category: 'tops',
    price: 74,
    was: 98,
    colour: 'White floral',
    sizes: ['XS', 'S', 'M', 'L'],
    medium: { chest: 54, shoulders: 42 },
    image: embroideredBlouse,
    fabric: '100% cotton',
    description:
      'Short sleeves, an open collar and small stitched flowers down the front. Long enough to tuck in or tie.',
  },
  {
    slug: 'chambray-shirt',
    name: 'Dotted Chambray Shirt',
    category: 'tops',
    price: 84,
    colour: 'Mid blue',
    sizes: ['XS', 'S', 'M', 'L'],
    medium: { chest: 52, shoulders: 41 },
    image: chambrayShirt,
    fabric: '100% cotton',
    description:
      'Soft chambray with a tiny woven dot and three-quarter sleeves. The colour fades a little with each wash.',
    isNew: true,
  },
  {
    slug: 'straight-trousers',
    name: 'Straight Leg Trousers',
    category: 'bottoms',
    price: 118,
    colour: 'Ink',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    medium: { waist: 37, hips: 50, inseam: 78 },
    image: straightTrousers,
    fabric: '98% cotton, 2% elastane',
    description:
      'Mid rise and straight from the hip down. Sharp enough for the office with the smallest bit of stretch.',
    edit: 'smart-chic',
  },
  {
    slug: 'cuffed-trousers',
    name: 'Cuffed Crepe Trousers',
    category: 'bottoms',
    price: 72,
    was: 96,
    colour: 'Dusty pink',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOut: ['XS'],
    medium: { waist: 35, hips: 54, inseam: 68 },
    image: cuffedTrousers,
    fabric: '100% viscose crepe',
    description:
      'An easy pull-on pair with patch pockets and a gathered cuff. Drapes well and hardly creases.',
  },
  {
    slug: 'pleated-midi-skirt',
    name: 'Pleated Midi Skirt',
    category: 'bottoms',
    price: 126,
    colour: 'Pale blush',
    sizes: ['XS', 'S', 'M', 'L'],
    medium: { waist: 35, hips: 56 },
    image: pleatedSkirt,
    fabric: '100% recycled polyester',
    description:
      'Fine pleats that are heat-set, so they survive the washing machine. Falls just below the knee.',
    isNew: true,
    edit: 'smart-chic',
  },
  {
    slug: 'leather-phone-bag',
    name: 'Leather Phone Bag',
    category: 'bags',
    price: 124,
    colour: 'Black',
    sizes: [ONE_SIZE],
    image: phoneBag,
    fabric: 'Smooth leather',
    description:
      'Holds a phone, cards and keys. The flap closes with a single stud, so you can open it with one hand.',
    edit: 'ready-to-go',
  },
  {
    slug: 'day-backpack',
    name: 'Day Backpack',
    category: 'bags',
    price: 98,
    colour: 'Navy',
    sizes: [ONE_SIZE],
    image: dayBackpack,
    fabric: 'Recycled polyester canvas',
    description:
      'A plain 18 litre backpack with a padded laptop sleeve and one front pocket.',
  },
]

export const findProduct = (slug?: string) => products.find((p) => p.slug === slug)
