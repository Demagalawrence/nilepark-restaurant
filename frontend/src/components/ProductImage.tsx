interface ProductImageProps {
  image: string;
  className?: string;
}

export default function ProductImage({ image, className }: ProductImageProps) {
  return <img src={image} alt="" className={className ?? 'w-full h-full object-cover'} draggable={false} />;
}
