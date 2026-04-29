import { Link } from 'react-router-dom';

interface Props {
  product: any; // You can replace with proper ProductResponse type later
}

export default function ProductCard({ product }: Props) {
  if (!product?.variants?.length) return null;

  // ✅ Get lowest priced variant
  const sortedVariants = [...product.variants].sort(
    (a, b) => a.price - b.price
  );

  const variant = sortedVariants[0];

  const price = variant.price;
  const originalPrice = variant.originalPrice;
  const discountPct = variant.discount;
  const stock = variant.stock;

  // ✅ Get primary image
  const primaryImage =
    product.images?.find((img: any) => img.isPrimary)?.url ||
    product.images?.[0]?.url ||
    '';

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-[#dfdede]"
    >
      {/* OUTER SPACING */}
      <div className="px-6 pt-6">
        <div
          className="relative w-full bg-white overflow-hidden"
          style={{ paddingBottom: '125%' }}
        >
          <img
            src={primaryImage}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Sale badge */}
          {discountPct > 0 && (
            <span className="absolute top-3 left-3 bg-[#ef4444] text-white text-[10px] px-2 py-[2px] tracking-[0.06rem]">
              SALE
            </span>
          )}

          {/* Stock badge */}
          {stock <= 2 && (
            <span className="absolute top-3 right-3 bg-black text-white text-[10px] px-2 py-[2px] tracking-[0.06rem]">
              {stock === 1 ? 'LAST 1' : `${stock} LEFT`}
            </span>
          )}
        </div>
      </div>

      {/* INFO */}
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
          <span>₹{(price / 100).toLocaleString()}</span>

          {originalPrice > price && (
            <>
              <span className="text-[#737373] line-through">
                ₹{(originalPrice / 100).toLocaleString()}
              </span>
              <span className="text-[#ef4444]">
                {discountPct}% OFF
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}