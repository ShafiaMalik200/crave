// Renders the real product photograph (cropped with object-fit: cover, never redrawn).
export default function FoodArt({ product, className = '', zoom = false }) {
  return (
    <img src={product.image} alt={product.name} draggable="false" loading="lazy"
      className={`w-full h-full object-cover ${zoom ? 'transition-transform duration-[1200ms] ease-out group-hover:scale-110' : ''} ${className}`}
      style={{ objectPosition: product.focus || '50% 50%' }} />
  )
}
