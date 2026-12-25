import { site } from "@/config/site";
import { productRepository } from "@/data/repositories";
import { BestPicks, ClosingSection, Hero, HomeStory } from "@/features/home";

const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
});

export default async function HomePage() {
  const products = await productRepository.listSummaries();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organization }} />
      <Hero />
      <HomeStory />
      <BestPicks products={products.filter((product) => product.featured).slice(0, 4)} />
      <ClosingSection />
    </>
  );
}
