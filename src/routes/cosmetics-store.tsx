import { createFileRoute } from '@tanstack/react-router'
import { StoreLayout } from '#/studies/cosmetics-store/StoreLayout'

export const Route = createFileRoute('/cosmetics-store')({ component: StoreLayout })
