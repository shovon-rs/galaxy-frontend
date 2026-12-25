import { site } from "@/config/site";
import { productRepository } from "@/data/repositories";
import {
  BestPicks,
  ClosingSection,
  Families,
  Hero,
  HomeStory,
  Ordering,
  Ritual,
  Spotlight,
} from "@/features/home";

const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
});

export default async function HomePage() {
  const products = await productRepository.listSummaries();
  // The first featured oil gets the large section, and the next ones the small cards.
  const [first, ...others] = [...products].sort((a, b) => Number(b.featured) - Number(a.featured));
  const spotlight = first && (await productRepository.getBySlug(first.slug));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organization }} />
      <Hero />
      <HomeStory />
      {spotlight && <Spotlight product={spotlight} />}
      <Ritual />
      <Families products={products} />
      <BestPicks products={others.slice(0, 4)} />
      <Ordering />
      <ClosingSection />
    </>
  );
}
