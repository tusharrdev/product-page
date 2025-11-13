import React, { useEffect, useMemo, useState } from "react";
import { Product, Variant } from "../data/products";
import { addToCart, CartItem } from "../utils/cart";
import Image from "next/image";
import { useRouter } from "next/router";

type Props = {
  product: Product;
  initialVariantSlug?: string | null;
};

export default function ProductBuilder({ product, initialVariantSlug }: Props) {
  const router = useRouter();

  const defaultVariant = product.variants[0];
  const initialVariant =
    product.variants.find((v) => v.slug === initialVariantSlug) ?? defaultVariant;

  const [variant, setVariant] = useState<Variant>(initialVariant);
  const [size, setSize] = useState(product.sizes[0].id);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [imageKey, setImageKey] = useState(0); 

  
  useEffect(() => {

    router.replace(
      {
        pathname: router.pathname,
        query: { ...router.query, color: variant.slug }
      },
      undefined,
      { shallow: true }
    );
  }, [variant, router]);

  const sizeObj = product.sizes.find((s) => s.id === size)!;

  const price = useMemo(() => {
    const base = product.basePrice;
    return base + variant.priceModifier + sizeObj.priceModifier;
  }, [product.basePrice, variant, sizeObj]);

  useEffect(() => {
    setImageKey((k) => k + 1);
  }, [variant.slug]);

  function incrementQty() {
    setQuantity((q) => Math.min(10, q + 1));
  }
  function decrementQty() {
    setQuantity((q) => Math.max(1, q - 1));
  }

  async function handleAddToCart() {
    setIsAdding(true);
    const item: CartItem = {
      productId: product.id,
      name: product.name,
      variant: variant.slug,
      color: variant.color,
      size: sizeObj.label,
      price,
      quantity
    };
    addToCart(item);
   
    await new Promise((r) => setTimeout(r, 400));
    setIsAdding(false);
    alert("Added to cart ✓");
  }

  return (
    <div className="product-grid">
      <section className="visual">
        <div className="image-shell">
        
          <img src={product.images.base} alt="base" className="base" />

         
          <div className="variant-wrap">
            <img
              key={imageKey}
              src={`/images/variants/${variant.slug}.jpg`}
              alt={variant.color}
              className="variant-img crossfade"
            />
          </div>
        </div>

        <div className="thumbs">
          {product.variants.map((v) => (
            <button
              aria-pressed={v.slug === variant.slug}
              key={v.id}
              className={`thumb ${v.slug === variant.slug ? "active" : ""}`}
              onClick={() => setVariant(v)}
            >
              <img src={`/images/variants/${v.slug}.jpg`} alt={v.color} />
            </button>
          ))}
        </div>
      </section>

      <aside className="controls">
        <h1>{product.name}</h1>
        <p className="desc">{product.description}</p>

        <div className="option">
          <label>Color</label>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            {product.variants.map((v) => (
              <button
                key={v.id}
                className={`chip ${v.slug === variant.slug ? "selected" : ""}`}
                onClick={() => setVariant(v)}
              >
                {v.color}
                {v.priceModifier ? ` (+₹${v.priceModifier})` : ""}
              </button>
            ))}
          </div>
        </div>

        <div className="option">
          <label>Size</label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            style={{ marginTop: 8, padding: "8px 10px", borderRadius: 6 }}
          >
            {product.sizes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label} {s.priceModifier ? `(+₹${s.priceModifier})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="option qty">
          <label>Quantity</label>
          <div className="qty-row">
            <button onClick={decrementQty} aria-label="Decrease">−</button>
            <div className="qty-num">{quantity}</div>
            <button onClick={incrementQty} aria-label="Increase">+</button>
          </div>
        </div>

        <div className="price-row">
          <div>
            <div className="price-rupee">₹{price}</div>
            <div className="price-sub">per item</div>
          </div>
          <div className="total">Total: ₹{price * quantity}</div>
        </div>

        
        <div className="sticky-cta">
          <button
            onClick={handleAddToCart}
            className="add-btn"
            disabled={isAdding}
          >
            {isAdding ? "Adding…" : `Add to Cart — ₹${price * quantity}`}
          </button>
        </div>

        <div style={{ marginTop: 12 }}>
          <small>Share this variant: {variant.slug}</small>
        </div>
      </aside>

      <style jsx>{`
        .product-grid {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 28px;
          align-items: start;
          max-width: 1100px;
          margin: 0 auto;
        }
        .visual { }
        .image-shell {
          position: relative;
          width: 100%;
          max-width: 640px;
          aspect-ratio: 1 / 1;
          background: #f6f7f9;
          border-radius: 12px;
          padding: 18px;
          overflow: hidden;
        }
        .image-shell img.base {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          z-index: 1;
        }
        .variant-wrap {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display:flex;
          align-items:center;
          justify-content:center;
        }
        .variant-img {
          width: 85%;
          height: auto;
          object-fit: contain;
          transition: opacity 350ms ease;
          opacity: 1;
        }
        .crossfade {
          /* fade handled by key change + default transition */
        }
        .thumbs {
          margin-top: 12px;
          display:flex;
          gap: 10px;
          flex-wrap:wrap;
        }
        .thumb {
          border: 1px solid #e5e7eb;
          padding: 6px;
          border-radius: 8px;
          background: white;
          cursor: pointer;
        }
        .thumb.active {
          border-color: #111827;
        }
        .thumb img { width: 48px; height: 48px; object-fit: contain; display:block; }

        .controls {
          position: relative;
          max-width: 380px;
        }
        .desc { color: #6b7280; margin-top: 8px; }

        .option { margin-top: 16px; }
        .chip {
          padding: 8px 12px;
          border-radius: 999px;
          border: 1px solid #e6e6e6;
          background: #fff;
          cursor: pointer;
        }
        .chip.selected { box-shadow: 0 2px 8px rgba(0,0,0,0.06); border-color: #111827; }

        .qty { margin-top: 16px; }
        .qty-row { display:flex; gap: 8px; align-items:center; margin-top: 8px; }
        .qty-row button { width: 36px; height: 36px; border-radius: 8px; border: 1px solid #d1d5db; background:white; }
        .qty-num { min-width: 40px; text-align:center; }

        .price-row { display:flex; justify-content:space-between; align-items:center; margin-top: 18px; padding-top:12px; border-top: 1px solid #f3f4f6; }
        .price-rupee { font-size: 20px; font-weight: 700; }
        .price-sub { color:#6b7280; font-size: 12px; }
        .total { font-weight: 700; }

        /* Sticky CTA */
        .sticky-cta {
          position: sticky;
          bottom: 18px;
          margin-top: 18px;
        }
        .add-btn {
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          background: linear-gradient(180deg,#111827,#0b1220);
          color: white;
          border: none;
          font-weight: 700;
          cursor: pointer;
        }

        /* responsive */
        @media (max-width: 900px) {
          .product-grid {
            grid-template-columns: 1fr;
            padding: 12px;
          }
          .controls { max-width: 100%; margin-top: 18px; }
          .image-shell { max-width: 100%; aspect-ratio: 1 / 1; }
        }
      `}</style>
    </div>
  );
}
