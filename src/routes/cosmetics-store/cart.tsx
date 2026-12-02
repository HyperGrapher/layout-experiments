import { createFileRoute } from '@tanstack/react-router'
import { CartPage } from '#/studies/cosmetics-store/pages/Cart'

export const Route = createFileRoute('/cosmetics-store/cart')({ component: CartPage })
