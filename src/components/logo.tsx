import Image from "next/image";
import full from "../../public/images/logo/full.svg";
import name from "../../public/images/logo/name.svg";
import short from "../../public/images/logo/short.svg";

const looks = { full, short, name };

type LogoProps = {
  /** "short" leaves out the word "Perfume", and "name" is only the word "Galaxy". */
  look?: keyof typeof looks;
  /** Leave empty where the name is already given in another way. */
  alt?: string;
  eager?: boolean;
  className?: string;
};

/** The client's logo, traced from their file and drawn in the light ink colour. */
export function Logo({ look = "full", alt = "", eager, className }: LogoProps) {
  return (
    <Image
      src={looks[look]}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      unoptimized
      className={className}
    />
  );
}
