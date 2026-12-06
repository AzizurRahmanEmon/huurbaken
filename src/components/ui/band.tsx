import Image from "next/image";

export function Band({ image }: { image: { src: string; alt: string } }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={1600}
        height={900}
        sizes="100vw"
        className="h-[clamp(240px,52vh,560px)] w-full"
      />
    </figure>
  );
}
