import Image from "next/image";

/** One image wrapper for local crop art and merchant-supplied image URLs. */
export function CropImage({ src, alt = "", className = "", width = 640, height = 400, ...rest }) {
  return (
    <Image
      src={src || "/images/products/mango.jpg"}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized
      {...rest}
    />
  );
}
