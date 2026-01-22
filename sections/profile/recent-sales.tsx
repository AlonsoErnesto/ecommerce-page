import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { EllipsisVerticalIcon } from '@heroicons/react/24/outline'
import { Fragment } from 'react'

import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardTitle } from '@/components/ui/card'

const recentSales = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    amount: '$1,999.00',
    status: 'Completed',
    image: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    product: "MacBook Pro 14'",
    date: 'Today at 4:32 PM',
  },
  {
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    amount: '$39.00',
    status: 'Pending',
    image: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    product: 'Logitech MX Master 3',
    date: 'Today at 2:15 PM',
  },
  {
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    amount: '$299.00',
    status: 'Completed',
    image: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    product: 'Keychron K2 V2',
    date: 'Yesterday',
  },
  {
    name: 'William Kim',
    email: 'will@email.com',
    amount: '$99.00',
    status: 'Completed',
    image: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    product: 'Magic Trackpad',
    date: '2 days ago',
  },
  {
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    amount: '$39.00',
    status: 'Processing',
    image: 'https://i.pravatar.cc/150?u=a04258114e29026708d',
    product: 'Laptop Stand',
    date: '2 days ago',
  },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

const getStatusIntent = (status: string): 'success' | 'primary' | 'warning' => {
  if (status === 'Completed') return 'success'
  if (status === 'Processing') return 'primary'
  return 'warning'
}

export function RecentSales() {
  return (
    <Card className="h-full flex flex-col border-border/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
      <div className="px-6 py-5 border-b border-border/50 flex justify-between items-center">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest transactions from your store.</CardDescription>
        </div>
        <button
          type="button"
          className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors"
        >
          View all
        </button>
      </div>
      <ul role="list" className="divide-y divide-border/50 overflow-auto flex-1">
        {recentSales.map((sale, index) => (
          <li
            key={index}
            className="group flex items-center justify-between gap-x-6 py-4 px-6 hover:bg-muted/50 transition-all duration-200"
          >
            <div className="flex min-w-0 gap-x-4">
              <Avatar
                src={sale.image}
                fallback={sale.name.charAt(0)}
                size="md"
                className="ring-2 ring-transparent group-hover:ring-border transition-all"
              />
              <div className="min-w-0 flex-auto">
                <p className="text-sm font-semibold leading-6 text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {sale.name}
                </p>
                <div className="flex items-center gap-2">
                  <p className="truncate text-xs text-muted-foreground">{sale.product}</p>
                  <span className="inline-block w-1 h-1 rounded-full bg-border" />
                  <p className="text-xs text-muted-foreground">{sale.email}</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-sm font-medium leading-6 text-foreground">{sale.amount}</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-xs text-muted-foreground">{sale.date}</p>
                <Badge intent={getStatusIntent(sale.status)} size="sm" className="bg-opacity-50">
                  {sale.status}
                </Badge>
              </div>
            </div>
            {/* Mobile View Adjustment */}
            <div className="sm:hidden flex flex-col items-end">
              <p className="text-sm font-medium text-foreground">{sale.amount}</p>
              <Badge intent={getStatusIntent(sale.status)} size="sm">
                {sale.status}
              </Badge>
            </div>

            <Menu as="div" className="relative flex-none">
              <MenuButton className="-m-2.5 block p-2.5 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted">
                <span className="sr-only">Open options</span>
                <EllipsisVerticalIcon className="h-5 w-5" aria-hidden="true" />
              </MenuButton>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <MenuItems className="absolute right-0 z-10 mt-2 w-32 origin-top-right rounded-xl bg-white dark:bg-zinc-900 py-2 shadow-xl ring-1 ring-gray-900/5 dark:ring-zinc-700/50 focus:outline-none">
                  <MenuItem>
                    {({ active }) => (
                      <a
                        href="#"
                        className={classNames(
                          active ? 'bg-muted' : '',
                          'block px-3 py-1 text-sm leading-6 text-foreground mx-1 rounded-lg transition-colors',
                        )}
                      >
                        View details
                      </a>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <a
                        href="#"
                        className={classNames(
                          active ? 'bg-muted' : '',
                          'block px-3 py-1 text-sm leading-6 text-foreground mx-1 rounded-lg transition-colors',
                        )}
                      >
                        Contact
                      </a>
                    )}
                  </MenuItem>
                </MenuItems>
              </Transition>
            </Menu>
          </li>
        ))}
      </ul>
    </Card>
  )
}
