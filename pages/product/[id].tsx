import { GetServerSideProps } from "next";
import Head from "next/head";
import productData from "../../data/products";
import ProductBuilder from "../../components/ProductBuilder";
import { Product } from "../../data/products";

type Props = {
  product: Product;
  selectedVariantSlug?: string;
};

export default function ProductPage({ product, selectedVariantSlug }: Props) {
  const ogImage = selectedVariantSlug
    ? `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/images/variants/${selectedVariantSlug}.jpg`
    : `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}${product.images.base}`;

  return (
    <>
      <Head>
        <title>{product.name} — Customize | ₹{product.basePrice}</title>
        <meta name="description" content={product.description} />
        {/* Open Graph */}
        <meta property="og:title" content={`${product.name} • Customize`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content="product" />
        {/* canonical */}
        <link rel="canonical" href={`/product/${product.id}`} />
      </Head>

      <main style={{ padding: 24 }}>
        <ProductBuilder product={product} initialVariantSlug={selectedVariantSlug} />
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {

  const { id } = ctx.params ?? {};
  const selectedColor = typeof ctx.query.color === "string" ? ctx.query.color : undefined;

  const selectedVariantSlug =
    selectedColor && productData.variants.find((v) => v.slug === selectedColor) ? selectedColor : undefined;

  return {
    props: {
      product: productData,
      selectedVariantSlug: selectedVariantSlug ?? null
    }
  };
};
