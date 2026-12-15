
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

  const previewStyles = {
    "--primary": primaryColor,
    "--secondary": secondaryColor,
    "--preview-font": font,
    backgroundColor: "var(--secondary)",
    fontFamily: "var(--preview-font)",
  } as CSSProperties;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6">
      {/* Preview Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-800">
            Live Preview
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Changes appear instantly
          </p>
        </div>

        {/* Preview Mode Toggle */}
        <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            aria-pressed={previewMode === "desktop"}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
              previewMode === "desktop"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            Desktop
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            aria-pressed={previewMode === "mobile"}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
              previewMode === "mobile"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Store Preview Frame */}
      <div
        className={`mx-auto min-h-125 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-[max-width] duration-500 ease-in-out ${
          previewMode === "mobile" ? "max-w-100" : "max-w-full"
        }`}
        style={previewStyles}
      >
        {/* Announcement Bar */}
        {showAnnouncement && (
          <div
            className="px-4 py-2.5 text-center text-xs font-medium text-white transition-colors duration-300"
            style={{ backgroundColor: "var(--primary)" }}
          >
            {announcementText}
          </div>
        )}

        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b border-black/5 px-5 py-5"
          style={{ backgroundColor: "var(--secondary)" }}
        >
          {validLogoUrl ? (
            <Image
              src={validLogoUrl}
              alt="Store logo"
              width={96}
              height={40}
              unoptimized
              className="h-10 max-w-24 object-contain transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <span
              className="text-lg font-bold tracking-tight"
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
                <span
                  key={`${item}-${index}`}
                  className="cursor-pointer transition-colors duration-200 hover:font-semibold hover:text-indigo-600"
                >
                  {item}
                </span>
              ))}
          </nav>
        </header>

        {/* Hero */}
        {heroEnabled && (
          <section
            className="relative flex min-h-80 flex-col items-center justify-center bg-cover bg-center p-8 text-center transition-all duration-500"
            style={{
              backgroundImage: validHeroImage
                ? `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("${validHeroImage}")`
                : undefined,
              backgroundColor: validHeroImage ? undefined : "var(--secondary)",
            }}
          >
            <h3
              className="text-3xl font-bold text-white transition-transform duration-300 hover:scale-[1.02]"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}
            >
              {heroHeading}
            </h3>

            <p
              className="mt-3 max-w-md text-sm leading-relaxed text-white"
              style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}
            >
              {heroSubheading}
            </p>

            <a
              href={heroButtonUrl || "#"}
              className="mt-6 inline-flex rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:shadow-xl active:scale-95"
              style={{ backgroundColor: "var(--primary)" }}
            >
              {heroButtonText}
            </a>
          </section>
        )}

        {/* Featured Products */}
        {featuredEnabled && (
          <section
            className="px-5 py-12 transition-colors duration-300"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            <h3 className="mb-8 text-center text-2xl font-bold tracking-tight text-slate-800">
              {featuredHeading}
            </h3>

            {products.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {products.map((product) => (
                  <article
                    key={product.id}
                    className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl"
                  >
                    {isValidImageUrl(product.image) ? (
                      <div className="overflow-hidden">
                        <Image
                          src={product.image.trim()}
                          alt={product.name}
                          width={600}
                          height={600}
                          loading="eager"
                          unoptimized
                          className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-square items-center justify-center bg-slate-100 text-sm text-slate-400">
                        No image
                      </div>
                    )}

                    <div className="p-3">
                      <h4 className="text-sm font-semibold text-slate-800 transition-colors duration-200 group-hover:text-indigo-600">
                        {product.name}
                      </h4>

                      <p
                        className="mt-1 text-sm font-bold"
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
          className="px-6 py-10 text-center text-white transition-colors duration-300"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <p className="mx-auto max-w-md text-sm leading-relaxed text-white/90">
            {footerDescription}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm">
            {socialLinks
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
              .map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:text-white/70"
                >
                  {item}
                </span>
              ))}
          </div>

          <p className="mt-7 border-t border-white/20 pt-5 text-xs text-white/80">
            {copyrightText}
          </p>
        </footer>
      </div>
    </section>
  );
}
