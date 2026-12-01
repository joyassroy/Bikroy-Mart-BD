import ProductDetailClient from "./ProductDetailClient";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bmaart.com";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5004/api";
const IMAGE_BASE_URL = API_BASE_URL.replace(/\/api$/, "");
const OG_IMAGE = "/og-image.png?v=3";

function normalizeProductImage(image) {
  if (!image || (!image.startsWith("http") && !image.startsWith("/"))) return null;
  let url = image.startsWith("/") ? `${IMAGE_BASE_URL}${image}` : image;
  if (url.startsWith("http://") && !url.includes("localhost")) {
    url = url.replace("http://", "https://");
  }
  return url;
}

function toFacebookOgImage(url) {
  if (!url) return null;
  // Transform Cloudinary product images to 1200x630 JPEG so Facebook & WhatsApp always render them
  if (url.includes("res.cloudinary.com") && url.includes("/image/upload/")) {
    const transformed = url.replace(
      "/image/upload/",
      "/image/upload/f_jpg,q_auto:good,w_1200,h_630,c_pad,b_white/"
    );
    return {
      url: transformed,
      width: 1200,
      height: 630,
      type: "image/jpeg",
    };
  }
  return {
    url,
    width: 1200,
    height: 630,
  };
}

function getProductImages(product) {
  return (product?.images || []).map(normalizeProductImage).filter(Boolean);
}

async function fetchProductData(slug) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    const res = await fetch(`${API_BASE_URL}/products/slug/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch {
    return null;
  }
}

function formatSlugTitle(slug) {
  if (!slug) return "Product";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await fetchProductData(slug);

  if (!product) {
    const fallbackTitle = formatSlugTitle(slug);
    return {
      title: `${fallbackTitle} | Bikroymart BD`,
      description: `Buy ${fallbackTitle} online at the best price in Bangladesh with 60-minute express delivery on Bikroymart BD.`,
      alternates: {
        canonical: `/product/${slug}`,
      },
      openGraph: {
        title: `${fallbackTitle} | Bikroymart BD`,
        description: `Order fresh groceries & daily essentials with fast 60-minute delivery.`,
        url: `${SITE_URL}/product/${slug}`,
        siteName: "Bikroymart BD",
        locale: "en_BD",
        type: "website",
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: fallbackTitle }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${fallbackTitle} | Bikroymart BD`,
        description: `Order fresh groceries & daily essentials with fast 60-minute delivery.`,
        images: [OG_IMAGE],
      },
    };
  }

  const displayPrice = product.effectiveDiscountPrice || product.discountPrice || product.effectivePrice || product.price;
  const title = `${product.name} | Best Price in Bangladesh`;
  const cleanDescription = product.description
    ? product.description.replace(/\s+/g, " ").trim().slice(0, 160)
    : `Buy ${product.name} online at Bikroymart BD for ৳${displayPrice}. Fresh quality, best market price & 60-minute fast delivery in Bangladesh.`;

  const productImages = getProductImages(product);
  const ogImages = productImages.length
    ? productImages.map((imgUrl) => {
        const formatted = toFacebookOgImage(imgUrl);
        return {
          ...formatted,
          alt: product.name,
        };
      })
    : [{ url: OG_IMAGE, width: 1200, height: 630, alt: product.name }];

  const primaryImage = ogImages[0]?.url || OG_IMAGE;

  const keywords = [
    product.name,
    product.nameBn,
    product.category?.name,
    product.category?.nameBn,
    product.subcategory?.name,
    "online grocery",
    "bikroymart",
    "bmaart",
    "bangladesh grocery delivery",
  ].filter(Boolean);

  return {
    title,
    description: cleanDescription,
    keywords,
    alternates: {
      canonical: `/product/${slug}`,
    },
    openGraph: {
      title: `${product.name} - ৳${displayPrice} | Bikroymart BD`,
      description: cleanDescription,
      url: `${SITE_URL}/product/${slug}`,
      siteName: "Bikroymart BD",
      locale: "en_BD",
      type: "website",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} - ৳${displayPrice} | Bikroymart BD`,
      description: cleanDescription,
      images: [primaryImage],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const product = await fetchProductData(slug);
  const productImages = getProductImages(product);
  const displayPrice = product?.effectiveDiscountPrice || product?.discountPrice || product?.effectivePrice || product?.price;

  const productJsonLd = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: productImages.length ? productImages : [`${SITE_URL}${OG_IMAGE}`],
        description: product.description || product.name,
        sku: product.id || slug,
        category: product.category?.name || "Grocery",
        brand: {
          "@type": "Brand",
          name: "Bikroymart BD",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/product/${slug}`,
          priceCurrency: "BDT",
          price: displayPrice,
          itemCondition: "https://schema.org/NewCondition",
          availability:
            product.stock === 0
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: "Bikroymart BD",
          },
        },
        ...(product.reviews?.length
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: (
                  product.reviews.reduce((acc, r) => acc + (r.rating || 5), 0) /
                  product.reviews.length
                ).toFixed(1),
                reviewCount: product.reviews.length,
              },
            }
          : {}),
      }
    : null;

  return (
    <>
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      <ProductDetailClient slug={slug} initialProduct={product} />
    </>
  );
}
