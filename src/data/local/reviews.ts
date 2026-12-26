/** What a customer said about their oil. */
export type Review = {
  id: string;
  /** Their own words, used with their permission. Never write or improve one yourself. */
  text: string;
  name: string;
  /** A city, a business, or the oil they bought. */
  detail: string;
  isPlaceholder: boolean;
};

// EXAMPLES. They only show where real reviews will go, and are marked as examples on the page.
// Replace them with real customers' words and set isPlaceholder to false.
// With an empty list, the section disappears from the homepage.
export const reviews: Review[] = [
  {
    id: "example-1",
    text: "A customer’s own words about their favourite oil will appear here.",
    name: "Customer name",
    detail: "City, country",
    isPlaceholder: true,
  },
  {
    id: "example-2",
    text: "A shop owner’s own words about ordering larger quantities will appear here.",
    name: "Shop owner’s name",
    detail: "Business, country",
    isPlaceholder: true,
  },
  {
    id: "example-3",
    text: "A customer’s own words about delivery and how the scent lasted will appear here.",
    name: "Customer name",
    detail: "The oil they bought",
    isPlaceholder: true,
  },
];
