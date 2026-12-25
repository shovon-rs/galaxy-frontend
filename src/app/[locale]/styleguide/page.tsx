import type { Metadata } from "next";
import { Button } from "@/components/button";
import { OptionGroup } from "@/components/option-group";
import { TextField } from "@/components/text-field";

// Internal page for approving the visual system, so its text is not translated.
export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const colours = [
  ["canvas", "bg-canvas"],
  ["surface", "bg-surface"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["line", "bg-line"],
  ["control", "bg-control"],
  ["amber", "bg-amber"],
  ["amber-dark", "bg-amber-dark"],
  ["amber-light", "bg-amber-light"],
  ["error", "bg-error"],
  ["success", "bg-success"],
] as const;

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-12">
      <h2 className="mb-8 text-title-2">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleGuidePage() {
  return (
    <div className="page-margins py-16">
      <h1 className="mb-12 text-title-1">Style guide</h1>

      <Block title="Type">
        <div className="space-y-6">
          <p className="text-display font-medium">Dark rose, smoky oud</p>
          <p className="text-title-1 font-medium">Dark rose, smoky oud</p>
          <p className="text-title-2 font-medium">Dark rose, smoky oud</p>
          <p className="text-title-3 font-medium">Dark rose, smoky oud</p>
          <p className="max-w-[60ch]">
            A small amount is enough. Apply it to the wrists and let the warmth of your skin bring
            the scent forward.
          </p>
          <p className="text-small text-muted">Total before delivery</p>
          <p lang="ar" dir="rtl" className="text-title-1 font-medium">
            زيوت عطرية من دبي
          </p>
        </div>
      </Block>

      <Block title="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {colours.map(([name, background]) => (
            <li key={name}>
              <div className={`h-24 border border-line ${background}`} />
              <p className="mt-2 text-small">{name}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Add to cart</Button>
          <Button variant="secondary">View details</Button>
          <Button variant="text">Continue shopping</Button>
          <Button loadingText="Adding...">Add to cart</Button>
          <Button disabled>Out of stock</Button>
        </div>
      </Block>

      <Block title="Size options">
        <OptionGroup
          legend="Size (examples only)"
          name="size"
          defaultValue="6"
          options={[
            { value: "3", label: "3 ml" },
            { value: "6", label: "6 ml" },
            { value: "12", label: "12 ml", unavailable: true },
          ]}
        />
      </Block>

      <Block title="Form fields">
        <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
          <TextField label="Full name" name="name" autoComplete="off" />
          <TextField label="City" name="city" hint="Where we deliver your order" />
          <TextField
            label="Phone"
            name="phone"
            defaultValue="12"
            error="Enter a phone number with country code"
          />
          <TextField label="Country" name="country" defaultValue="Not available yet" disabled />
        </div>
      </Block>
    </div>
  );
}
