import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '#/studies/cosmetics-store/pages/About'

export const Route = createFileRoute('/cosmetics-store/about')({ component: AboutPage })
