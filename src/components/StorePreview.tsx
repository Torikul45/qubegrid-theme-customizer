"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { availableProducts } from "@/components/FeaturedProductsSettings";

interface StorePreviewProps {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: string;
  logoUrl: string;
  navigation: string;
  showAnnouncement: boolean;
  announcementText: string;
  heroEnabled: boolean;
  heroHeading: string;
  heroSubheading: string;
  heroImage: string;
  heroImageFile: string;
  heroButtonText: string;
  heroButtonUrl: string;
  featuredEnabled: boolean;
  featuredHeading: string;
  productCount: number;
  selectedProducts: number[];
  footerDescription: string;
  socialLinks: string;
  copyrightText: string;
}

function isValidImageUrl(url: string | undefined) {
  if (!url || typeof url !== "string") return false;

  try {
    const parsed = new URL(url.trim());

    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      Boolean(parsed.hostname)
    );
  } catch {
    return false;
  }
}

export default function StorePreview({
  storeName,
  primaryColor,
  secondaryColor,
  font,
  logoUrl,
  navigation,
  showAnnouncement,
  announcementText,
  heroEnabled,
  heroHeading,
  heroSubheading,
  heroImage,
  heroImageFile,
  heroButtonText,
  heroButtonUrl,
  featuredEnabled,
  featuredHeading,
  productCount,
  selectedProducts,
  footerDescription,
  socialLinks,
  copyrightText,
}: StorePreviewProps) {
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">(
    "desktop",
  );

  const products = availableProducts
    .filter((product) => selectedProducts.includes(product.id))
    .slice(0, productCount);

  const validLogoUrl = isValidImageUrl(logoUrl) ? logoUrl.trim() : "";
  const validHeroImage =
    heroImageFile || (isValidImageUrl(heroImage) ? heroImage.trim() : "");

  // Dynamic CSS Variables
  const previewStyles = {
    "--primary": primaryColor,
    "--secondary": secondaryColor,
    "--preview-font": font,
    backgroundColor: "var(--secondary)",
    fontFamily: "var(--preview-font)",
  } as CSSProperties;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Live Preview</h2>
          <p className="text-xs text-slate-500">Changes appear instantly</p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              previewMode === "desktop"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            Desktop
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              previewMode === "mobile"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      <div
        className={`mx-auto min-h-125 w-full overflow-hidden rounded-lg border border-slate-200 transition-[max-width] duration-300 ease-in-out ${
          previewMode === "mobile" ? "max-w-100" : "max-w-full"
        }`}
        style={previewStyles}
      >
        {/* Announcement Bar */}
        {showAnnouncement && (
          <div
            className="px-4 py-2 text-center text-xs text-white"
            style={{ backgroundColor: "var(--primary)" }}
          >
            {announcementText}
          </div>
        )}

        {/* Header */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 px-5 py-5"
          style={{ backgroundColor: "var(--secondary)" }}
        >
          {validLogoUrl ? (
            <Image
              src={validLogoUrl}
              alt="Store logo"
              width={96}
              height={40}
              unoptimized
              className="h-10 max-w-24 object-contain"
            />
          ) : (
            <span
              className="text-lg font-bold"
              style={{ color: "var(--primary)" }}
            >
              {storeName || "My Online Store"}
            </span>
          )}

          <nav className="flex flex-wrap gap-4 text-sm text-slate-600">
            {navigation
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
              .map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
          </nav>
        </div>

        {/* Hero */}
        {heroEnabled && (
          <div
            className="relative flex min-h-80 flex-col items-center justify-center bg-cover bg-center p-8 text-center"
            style={{
              backgroundImage: validHeroImage
                ? `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("${validHeroImage}")`
                : undefined,
              backgroundColor: validHeroImage ? undefined : "var(--secondary)",
            }}
          >
            <h3
              className="text-3xl font-bold text-white"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}
            >
              {heroHeading}
            </h3>

            <p
              className="mt-3 max-w-md text-sm text-white"
              style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}
            >
              {heroSubheading}
            </p>

            <a
              href={heroButtonUrl || "#"}
              className="mt-6 rounded-lg px-6 py-3 text-sm font-medium text-white"
              style={{ backgroundColor: "var(--primary)" }}
            >
              {heroButtonText}
            </a>
          </div>
        )}

        {/* Featured Products */}
        {featuredEnabled && (
          <section
            className="px-5 py-10"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            <h3 className="mb-6 text-center text-2xl font-bold">
              {featuredHeading}
            </h3>

            {products.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {products.map((product) => (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                  >
                    {isValidImageUrl(product.image) ? (
                      <Image
                        src={product.image.trim()}
                        alt={product.name}
                        width={600}
                        height={600}
                        loading="eager"
                        unoptimized
                        className="aspect-square w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-square items-center justify-center bg-slate-100 text-sm text-slate-400">
                        No image
                      </div>
                    )}

                    <div className="p-3">
                      <h4 className="text-sm font-semibold">{product.name}</h4>

                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: "var(--primary)" }}
                      >
                        ${product.price}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-slate-400">
                No products selected.
              </p>
            )}
          </section>
        )}

        {/* Footer */}
        <footer
          className="px-6 py-8 text-center text-white"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <p className="mx-auto max-w-md text-sm">{footerDescription}</p>

          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
            {socialLinks
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
              .map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
          </div>

          <p className="mt-6 border-t border-white/20 pt-4 text-xs text-white/80">
            {copyrightText}
          </p>
        </footer>
      </div>
    </section>
  );
}
