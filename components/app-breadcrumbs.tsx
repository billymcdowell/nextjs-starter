'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { DotsThreeVerticalIcon } from '@phosphor-icons/react'

interface BreadcrumbItemType {
  label: string
  href: string
  isCurrent: boolean
}

function formatLabel(segment: string): string {
  return segment
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function generateBreadcrumbs(pathname: string): BreadcrumbItemType[] {
  const segments = pathname
    .split('/')
    .filter((segment) => segment.length > 0)

  const breadcrumbs: BreadcrumbItemType[] = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      isCurrent: pathname === '/dashboard',
    },
  ]

  let currentPath = ''
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`
    const isCurrent = index === segments.length - 1

    // Check if this href already exists to avoid duplicates
    const existingBreadcrumb = breadcrumbs.find(
      (b) => b.href === currentPath
    )

    if (!existingBreadcrumb) {
      breadcrumbs.push({
        label: formatLabel(segment),
        href: currentPath,
        isCurrent,
      })
    } else {
      // Update the existing breadcrumb's isCurrent status if needed
      existingBreadcrumb.isCurrent = isCurrent
    }
  })

  return breadcrumbs
}

export function AppBreadcrumbs() {
  const pathname = usePathname()
  const breadcrumbs = generateBreadcrumbs(pathname)

  // If only 1 item (home) or on home page, don't show anything
  if (breadcrumbs.length <= 1) {
    return null
  }

  const showCollapse = breadcrumbs.length > 3
  let visibleItems: BreadcrumbItemType[] = []
  let hiddenItems: BreadcrumbItemType[] = []

  if (showCollapse) {
    // Show first item, last item, and hide middle items
    visibleItems = [breadcrumbs[0], breadcrumbs[breadcrumbs.length - 1]]
    hiddenItems = breadcrumbs.slice(1, -1)
  } else {
    visibleItems = breadcrumbs
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {visibleItems.map((item, index) => (
          <div key={item.href} className="flex items-center gap-1.5">
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {item.isCurrent ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>

            {/* Dropdown for hidden items - show after first item */}
            {showCollapse && index === 0 && hiddenItems.length > 0 && (
              <div className="flex items-center gap-1.5">
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                      >
                        <DotsThreeVerticalIcon className="size-4" />
                        <span className="sr-only">More breadcrumbs</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      {hiddenItems.map((hiddenItem) => (
                        <DropdownMenuItem key={hiddenItem.href} asChild>
                          <Link href={hiddenItem.href}>
                            {hiddenItem.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </BreadcrumbItem>
              </div>
            )}
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
