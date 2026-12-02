import { createFileRoute } from '@tanstack/react-router'
import { ProductPage } from '#/studies/cosmetics-store/pages/Product'

export const Route = createFileRoute('/cosmetics-store/product/$slug')({ component: Product })

function Product() {
  const { slug } = Route.useParams()
  return <ProductPage slug={slug} />
}
