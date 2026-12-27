import { site } from "@/config/site";
import { reviews } from "@/data/local/reviews";
import { productRepository } from "@/data/repositories";
import {
  BackInStock,
  Categories,
  ClosingSection,
  Families,
  Films,
  Hero,
  HomeStory,
  NewFragrance,
  Ordering,
  Reviews,
  Ritual,
  WhyUs,
} from "@/features/home";
import { Entrances } from "@/motion/entrances";

const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
});

export default async function HomePage() {
  const products = await productRepository.listSummaries();
  const [first, ...otherNew] = products.filter(({ arrival }) => arrival === "new").reverse();
  const newest = first && (await productRepository.getBySlug(first.slug));

  // First what is sold and why to buy it here, then the story of the oil, then help choosing.
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organization }} />
      <Hero />
      <Categories />
      <BackInStock products={products.filter(({ arrival }) => arrival === "back")} />
      {newest && <NewFragrance newest={newest} others={otherNew.slice(0, 2)} />}
      <WhyUs />
      <HomeStory />
      <Films />
      <Ritual />
      <Families products={products} />
      <Reviews reviews={reviews} />
      <Ordering />
      <ClosingSection />
      <Entrances />
    </>
  );
}
