import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '#/studies/cosmetics-store/pages/Home'

export const Route = createFileRoute('/cosmetics-store/')({ component: HomePage })
