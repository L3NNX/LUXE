import { Link } from 'react-router-dom';
import { Product } from '../data/products';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-[#dfdede]"
    >
      {/* OUTER SPACING (same as homepage cards) */}
      <div className="px-6 pt-6">

        {/* Image */}
        <div
          className="relative w-full bg-white overflow-hidden"
          style={{ paddingBottom: '125%' }} // 4:5 ratio (closer to LUXE)
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Sale badge */}
          {product.discount > 0 && (
            <span className="absolute top-3 left-3 bg-[#ef4444] text-white text-[10px] px-2 py-[2px] tracking-[0.06rem]">
              SALE
            </span>
          )}

          {/* Stock badge */}
          {product.stock <= 2 && (
            <span className="absolute top-3 right-3 bg-black text-white text-[10px] px-2 py-[2px] tracking-[0.06rem]">
              {product.stock === 1 ? 'LAST 1' : `${product.stock} LEFT`}
            </span>
          )}
        </div>

      </div>

      {/* INFO (aligned with homepage spacing) */}
      <div className="px-6 pb-6 pt-4">

        {/* Brand */}
        <p className="text-[12px] text-[#737373] tracking-[0.06rem] mb-1">
          {product.brand}
        </p>

        {/* Name */}
        <p className="text-[14px] tracking-[0.06rem] leading-snug line-clamp-2 mb-2">
          {product.name}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2 text-[13px] tracking-[0.06rem]">
          <span>₹{product.price.toLocaleString()}</span>

          <span className="text-[#737373] line-through">
            ₹{product.originalPrice.toLocaleString()}
          </span>

          <span className="text-[#ef4444]">
            {discountPct}% OFF
          </span>
        </div>

      </div>
    </Link>
  );
}