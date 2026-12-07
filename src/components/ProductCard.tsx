import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { formatINR, getDiscountPercent } from '../data/catalog';
import type { Product } from '../types/store';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist, setQuickViewProduct, siteConfig } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);

  const variant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const discountPct = getDiscountPercent(variant.price, variant.mrp);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group flex flex-col">
      <div
        className="relative aspect-square rounded-2xl overflow-hidden"
        style={{ backgroundColor: siteConfig.colors.cardSurface }}
      >
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        </Link>

        {discountPct > 0 && (
          <span
            className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-[11px] font-bold tracking-tight shadow-xs"
            style={{ backgroundColor: siteConfig.colors.sale }}
          >
            Save {discountPct}%
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition ${
            isWishlisted
              ? 'text-white shadow'
              : 'bg-white/90 text-[#171717] hover:bg-[#171717] hover:text-white opacity-0 group-hover:opacity-100'
          }`}
          style={isWishlisted ? { backgroundColor: siteConfig.colors.sale } : undefined}
          aria-label="Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="flex-1 py-2.5 px-4 rounded-full text-white text-xs font-semibold shadow-lg transition text-center"
            style={{ backgroundColor: siteConfig.colors.primary }}
          >
            Choose options
          </button>
          <button
            type="button"
            onClick={() => addToCart(product.id, variant.id, 1, true)}
            className="py-2.5 px-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#171717] text-xs font-bold shadow-lg border border-neutral-200 transition"
          >
            + Add
          </button>
        </div>
      </div>

      <div className="pt-3.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
              Vendor: {siteConfig.brand.name}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="block text-[15px] font-semibold leading-snug hover:underline line-clamp-2"
          >
            {product.name}
          </Link>

          {product.variants.length > 1 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariantId(v.id)}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-medium border transition ${
                    v.id === variant.id
                      ? 'text-white border-transparent'
                      : 'border-neutral-300 text-neutral-600 hover:border-neutral-800'
                  }`}
                  style={
                    v.id === variant.id ? { backgroundColor: siteConfig.colors.primary } : undefined
                  }
                >
                  {v.capacityOrSize}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-baseline gap-2 pt-1">
          <span
            className="text-sm sm:text-[15px] font-bold"
            style={{ color: siteConfig.colors.sale }}
          >
            {product.variants.length > 1 ? 'From ' : ''}
            {formatINR(variant.price)}
          </span>
          {variant.mrp > variant.price && (
            <span className="text-xs text-neutral-400 line-through">
              {formatINR(variant.mrp)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
