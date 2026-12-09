export default function MenuImage({ item, className = '', loading = 'lazy' }) {
  return (
    <picture>
      <source type="image/webp" srcSet={item.imageSrcSet} sizes={item.imageSizes} />
      <img
        src={item.imageFallback || item.image}
        alt={item.name}
        width={800}
        height={800}
        loading={loading}
        decoding="async"
        className={`food-shadow object-contain ${className}`}
      />
    </picture>
  );
}