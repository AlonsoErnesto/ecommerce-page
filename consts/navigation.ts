import { ItemNavType } from '@/types/layout/navbar.types'

export const Navigation: ItemNavType[] = [
  {
    id: 1,
    name: 'Home',
    href: '/',
    icon: 'HomeIcon',
  },
  {
    id: 2,
    name: 'Search',
    href: '/search',
    icon: 'Search',
  },
  {
    id: 3,
    name: 'Films',
    href: '/films',
    icon: 'Film',
  },
  {
    id: 4,
    name: 'Posts',
    href: '/posts',
    icon: 'SquarePlus',
  },
  {
    id: 5,
    name: 'Messages',
    href: '/messages',
    icon: 'MessageCircle',
  },
  {
    id: 6,
    name: 'Profile',
    href: '/profile',
    icon: 'CircleUser',
  },
]
