"use client";

import { useEffect, useRef, useState } from "react";
import Sidebar from "@/components/Sidebar";
import DashboardHeader from "@/components/DashboardHeader";
import SettingsPanel from "@/components/SettingsPanel";
import StorePreview from "@/components/StorePreview";
import FeaturedProductsSettings from "@/components/FeaturedProductsSettings";
import DynamicForm from "@/components/DynamicForm";

const IMAGE_DB_NAME = "qubegrid-image-db";
const IMAGE_STORE_NAME = "images";
const HERO_IMAGE_KEY = "heroImageFile";

function openImageDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IMAGE_DB_NAME, 1);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(IMAGE_STORE_NAME)) {
        database.createObjectStore(IMAGE_STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveHeroImage(image: string): Promise<void> {
  const database = await openImageDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(IMAGE_STORE_NAME, "readwrite");

    transaction.objectStore(IMAGE_STORE_NAME).put(image, HERO_IMAGE_KEY);

    transaction.oncomplete = () => {
      database.close();
      resolve();
    };

    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
  });
}

async function loadHeroImage(): Promise<string> {
  const database = await openImageDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(IMAGE_STORE_NAME, "readonly");

    const request = transaction
      .objectStore(IMAGE_STORE_NAME)
      .get(HERO_IMAGE_KEY);

    request.onsuccess = () => {
      database.close();
      resolve(typeof request.result === "string" ? request.result : "");
    };

    request.onerror = () => {
      database.close();
      reject(request.error);
    };
  });
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("General");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Undo / Redo history
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef(-1);

  // General settings
  const [storeName, setStoreName] = useState("My Online Store");
  const [primaryColor, setPrimaryColor] = useState("#6366f1");
  const [secondaryColor, setSecondaryColor] = useState("#f1f5f9");
  const [font, setFont] = useState("Arial");

  // Header settings
  const [logoUrl, setLogoUrl] = useState("");
  const [navigation, setNavigation] = useState("Home, Shop, About, Contact");
  const [draggedNavIndex, setDraggedNavIndex] = useState<number | null>(null);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [announcementText, setAnnouncementText] = useState(
    "Free shipping on orders over $50!",
  );

  // Hero settings
  const [heroEnabled, setHeroEnabled] = useState(true);
  const [heroHeading, setHeroHeading] = useState("Discover Your Style");
  const [heroSubheading, setHeroSubheading] = useState(
    "Explore our latest collection and find something you love.",
  );
  const [heroImage, setHeroImage] = useState("");
  const [heroImageFile, setHeroImageFile] = useState("");
  const [heroButtonText, setHeroButtonText] = useState("Shop Now");
  const [heroButtonUrl, setHeroButtonUrl] = useState("/shop");

  // Featured Products settings
  const [featuredEnabled, setFeaturedEnabled] = useState(true);
  const [featuredHeading, setFeaturedHeading] = useState("Featured Products");
  const [productCount, setProductCount] = useState(3);
  const [selectedProducts, setSelectedProducts] = useState([1, 2, 3, 4]);

  // Footer settings
  const [footerDescription, setFooterDescription] = useState(
    "Your trusted online store for quality products.",
  );
  const [socialLinks, setSocialLinks] = useState(
    "Facebook, Instagram, LinkedIn",
  );
  const [copyrightText, setCopyrightText] = useState(
    "© 2026 My Online Store. All rights reserved.",
  );
  // Load uploaded hero image from IndexedDB
  useEffect(() => {
    loadHeroImage()
      .then((image) => {
        if (image) {
          setHeroImageFile(image);
        }
      })
      .catch(() => {
        console.error("Unable to load uploaded hero image.");
      });
  }, []);

  // Load saved settings from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedSettings = localStorage.getItem("qubegrid-settings");

        if (!savedSettings) return;

        const parsed = JSON.parse(savedSettings);

        setStoreName(parsed.storeName ?? "My Online Store");
        setPrimaryColor(parsed.primaryColor ?? "#6366f1");
        setSecondaryColor(parsed.secondaryColor ?? "#f1f5f9");
        setFont(parsed.font ?? "Arial");
        setLogoUrl(parsed.logoUrl ?? "");
        setNavigation(parsed.navigation ?? "Home, Shop, About, Contact");
        setShowAnnouncement(parsed.showAnnouncement ?? true);
        setAnnouncementText(
          parsed.announcementText ?? "Free shipping on orders over $50!",
        );
        setHeroEnabled(parsed.heroEnabled ?? true);
        setHeroHeading(parsed.heroHeading ?? "Discover Your Style");
        setHeroSubheading(
          parsed.heroSubheading ??
            "Explore our latest collection and find something you love.",
        );
        setHeroImage(parsed.heroImage ?? "");
        setHeroButtonText(parsed.heroButtonText ?? "Shop Now");
        setHeroButtonUrl(parsed.heroButtonUrl ?? "/shop");
        setFeaturedEnabled(parsed.featuredEnabled ?? true);
        setFeaturedHeading(parsed.featuredHeading ?? "Featured Products");
        setProductCount(parsed.productCount ?? 3);
        setSelectedProducts(parsed.selectedProducts ?? [1, 2, 3, 4]);
        setFooterDescription(
          parsed.footerDescription ??
            "Your trusted online store for quality products.",
        );
        setSocialLinks(parsed.socialLinks ?? "Facebook, Instagram, LinkedIn");
        setCopyrightText(
          parsed.copyrightText ??
            "© 2026 My Online Store. All rights reserved.",
        );
      } catch {
        console.error("Unable to load saved settings.");
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // All store settings
  const settings = {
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
    heroButtonText,
    heroButtonUrl,
    featuredEnabled,
    featuredHeading,
    productCount,
    selectedProducts,
    footerDescription,
    socialLinks,
    copyrightText,
  };

  const settingsSnapshot = JSON.stringify(settings);

  // Restore settings from a history snapshot
  const applySettings = (savedSettings: typeof settings) => {
    setStoreName(savedSettings.storeName);
    setPrimaryColor(savedSettings.primaryColor);
    setSecondaryColor(savedSettings.secondaryColor);
    setFont(savedSettings.font);
    setLogoUrl(savedSettings.logoUrl);
    setNavigation(savedSettings.navigation);
    setShowAnnouncement(savedSettings.showAnnouncement);
    setAnnouncementText(savedSettings.announcementText);
    setHeroEnabled(savedSettings.heroEnabled);
    setHeroHeading(savedSettings.heroHeading);
    setHeroSubheading(savedSettings.heroSubheading);
    setHeroImage(savedSettings.heroImage);
    setHeroButtonText(savedSettings.heroButtonText);
    setHeroButtonUrl(savedSettings.heroButtonUrl);
    setFeaturedEnabled(savedSettings.featuredEnabled);
    setFeaturedHeading(savedSettings.featuredHeading);
    setProductCount(savedSettings.productCount);
    setSelectedProducts(savedSettings.selectedProducts);
    setFooterDescription(savedSettings.footerDescription);
    setSocialLinks(savedSettings.socialLinks);
    setCopyrightText(savedSettings.copyrightText);
  };

  // Automatically record settings changes with debounce
  useEffect(() => {
    // First snapshot: initial settings
    if (historyRef.current.length === 0) {
      historyRef.current = [settingsSnapshot];
      historyIndexRef.current = 0;
      setHistory([settingsSnapshot]);
      setHistoryIndex(0);
      return;
    }

    const timer = setTimeout(() => {
      const currentHistory = historyRef.current;
      const currentIndex = historyIndexRef.current;

      if (currentHistory[currentIndex] === settingsSnapshot) {
        return;
      }

      const newHistory = currentHistory.slice(0, currentIndex + 1);
      newHistory.push(settingsSnapshot);

      const limitedHistory = newHistory.slice(-30);
      const newIndex = limitedHistory.length - 1;

      historyRef.current = limitedHistory;
      historyIndexRef.current = newIndex;

      setHistory(limitedHistory);
      setHistoryIndex(newIndex);
    }, 2000);

    return () => clearTimeout(timer);
  }, [settingsSnapshot]);

  // Undo
  const handleUndo = () => {
    if (historyIndexRef.current <= 0) return;

    const newIndex = historyIndexRef.current - 1;
    const previousSettings = JSON.parse(
      historyRef.current[newIndex],
    ) as typeof settings;

    historyIndexRef.current = newIndex;
    setHistoryIndex(newIndex);
    applySettings(previousSettings);
  };

  // Redo
  const handleRedo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;

    const newIndex = historyIndexRef.current + 1;
    const nextSettings = JSON.parse(
      historyRef.current[newIndex],
    ) as typeof settings;

    historyIndexRef.current = newIndex;
    setHistoryIndex(newIndex);
    applySettings(nextSettings);
  };

  // Save settings to localStorage and hero image to IndexedDB
  const handleSave = async () => {
    try {
      localStorage.setItem("qubegrid-settings", JSON.stringify(settings));

      await saveHeroImage(heroImageFile);

      alert("Settings saved successfully!");
    } catch {
      alert("Unable to save settings. Please try again.");
    }
  };

  // Discard unsaved changes
  const handleDiscard = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to discard all unsaved changes?",
    );

    if (!confirmed) return;

    try {
      const savedSettings = localStorage.getItem("qubegrid-settings");

      if (!savedSettings) {
        alert("No saved settings found to restore.");
        return;
      }

      const parsed = JSON.parse(savedSettings) as typeof settings;

      applySettings(parsed);

      const savedImage = await loadHeroImage();
      setHeroImageFile(savedImage);

      const savedSnapshot = JSON.stringify(parsed);

      historyRef.current = [savedSnapshot];
      historyIndexRef.current = 0;

      setHistory([savedSnapshot]);
      setHistoryIndex(0);

      alert("Changes discarded successfully!");
    } catch {
      alert("Unable to discard changes. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <DashboardHeader onSave={handleSave} onDiscard={handleDiscard} />

      {/* Undo / Redo buttons */}
      <div className="flex justify-end gap-2 border-b border-slate-200 bg-white px-5 py-3">
        <button
          type="button"
          onClick={handleUndo}
          disabled={historyIndex <= 0}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          ↶ Undo
        </button>

        <button
          type="button"
          onClick={handleRedo}
          disabled={historyIndex < 0 || historyIndex >= history.length - 1}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          ↷ Redo
        </button>
      </div>

      <div
        className={`grid min-h-[calc(100vh-73px)] grid-cols-1 ${
          isSidebarCollapsed
            ? "lg:grid-cols-[72px_1fr]"
            : "lg:grid-cols-[220px_1fr]"
        }`}
      >
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed((prev) => !prev)}
        />

        <section className="grid grid-cols-1 gap-6 p-5 xl:grid-cols-2 xl:p-8">
          <SettingsPanel activeTab={activeTab}>
            {/* General Settings */}
            {activeTab === "General" && (
              <DynamicForm
                fields={[
                  {
                    name: "storeName",
                    label: "Store Name",
                    type: "text",
                    value: storeName,
                  },
                  {
                    name: "primaryColor",
                    label: "Primary Color",
                    type: "color",
                    value: primaryColor,
                  },
                  {
                    name: "secondaryColor",
                    label: "Secondary Color",
                    type: "color",
                    value: secondaryColor,
                  },
                  {
                    name: "font",
                    label: "Font Family",
                    type: "select",
                    value: font,
                    options: ["Arial", "Georgia", "Verdana", "Tahoma"],
                  },
                ]}
                onChange={(name, value) => {
                  switch (name) {
                    case "storeName":
                      setStoreName(value);
                      break;
                    case "primaryColor":
                      setPrimaryColor(value);
                      break;
                    case "secondaryColor":
                      setSecondaryColor(value);
                      break;
                    case "font":
                      setFont(value);
                      break;
                  }
                }}
              />
            )}

            {/* Header Settings */}
            {activeTab === "Header" && (
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Logo Image URL
                  </label>
                  <input
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="https://example.com/logo.png"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Navigation Items
                  </label>

                  <div className="space-y-2">
                    {navigation.split(",").map((item, index) => (
                      <div
                        key={`${item}-${index}`}
                        draggable
                        onDragStart={() => setDraggedNavIndex(index)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (
                            draggedNavIndex === null ||
                            draggedNavIndex === index
                          )
                            return;

                          const items = navigation
                            .split(",")
                            .map((nav) => nav.trim());
                          const [movedItem] = items.splice(draggedNavIndex, 1);
                          items.splice(index, 0, movedItem);

                          setNavigation(items.join(", "));
                          setDraggedNavIndex(null);
                        }}
                        onDragEnd={() => setDraggedNavIndex(null)}
                        className={`flex cursor-grab items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 ${
                          draggedNavIndex === index ? "opacity-40" : ""
                        }`}
                      >
                        <span className="text-slate-400">☰</span>
                        <span className="text-sm font-medium">
                          {item.trim()}
                        </span>
                        <span className="ml-auto text-xs text-slate-400">
                          Drag
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Drag and drop items to change their order.
                  </p>

                  <input
                    value={navigation}
                    onChange={(e) => setNavigation(e.target.value)}
                    className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2"
                    placeholder="Home, Shop, About, Contact"
                  />
                </div>

                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4 text-sm font-medium">
                  Show Announcement Bar
                  <input
                    type="checkbox"
                    checked={showAnnouncement}
                    onChange={(e) => setShowAnnouncement(e.target.checked)}
                    className="h-5 w-5 accent-indigo-600"
                  />
                </label>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Announcement Text
                  </label>
                  <input
                    value={announcementText}
                    onChange={(e) => setAnnouncementText(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
            )}

            {/* Hero Settings */}
            {activeTab === "Hero" && (
              <div className="space-y-6">
                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4 text-sm font-medium">
                  Enable Hero Section
                  <input
                    type="checkbox"
                    checked={heroEnabled}
                    onChange={(e) => setHeroEnabled(e.target.checked)}
                    className="h-5 w-5 accent-indigo-600"
                  />
                </label>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Hero Heading
                  </label>
                  <input
                    value={heroHeading}
                    onChange={(e) => setHeroHeading(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Hero Subheading
                  </label>
                  <textarea
                    value={heroSubheading}
                    onChange={(e) => setHeroSubheading(e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Background Image URL
                  </label>
                  <input
                    value={heroImage}
                    onChange={(e) => setHeroImage(e.target.value)}
                    placeholder="https://example.com/hero.jpg"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Upload Hero Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (!file) return;

                      if (!file.type.startsWith("image/")) {
                        alert("Please select a valid image file.");
                        e.target.value = "";
                        return;
                      }

                      if (file.size > 3 * 1024 * 1024) {
                        alert("Image size must be less than 3MB.");
                        e.target.value = "";
                        return;
                      }

                      const reader = new FileReader();

                      reader.onload = () => {
                        if (typeof reader.result === "string") {
                          setHeroImageFile(reader.result);
                          setHeroImage("");
                        }
                      };

                      reader.onerror = () => {
                        alert("Unable to read the selected image.");
                      };

                      reader.readAsDataURL(file);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />

                  <p className="mt-1 text-xs text-slate-500">
                    Select an image from your computer.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Button Text
                  </label>
                  <input
                    value={heroButtonText}
                    onChange={(e) => setHeroButtonText(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Button URL
                  </label>
                  <input
                    value={heroButtonUrl}
                    onChange={(e) => setHeroButtonUrl(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
            )}

            {/* Featured Products Settings */}
            {activeTab === "Featured Products" && (
              <FeaturedProductsSettings
                enabled={featuredEnabled}
                onEnabledChange={setFeaturedEnabled}
                heading={featuredHeading}
                onHeadingChange={setFeaturedHeading}
                productCount={productCount}
                onProductCountChange={setProductCount}
                selectedProducts={selectedProducts}
                onSelectedProductsChange={setSelectedProducts}
              />
            )}

            {/* Footer Settings */}
            {activeTab === "Footer" && (
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Footer Description
                  </label>
                  <textarea
                    value={footerDescription}
                    onChange={(e) => setFooterDescription(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    rows={3}
                    placeholder="Enter footer description"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Social Links
                  </label>
                  <input
                    type="text"
                    value={socialLinks}
                    onChange={(e) => setSocialLinks(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    placeholder="Facebook, Instagram, LinkedIn"
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Separate social platforms with commas.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Copyright Text
                  </label>
                  <input
                    type="text"
                    value={copyrightText}
                    onChange={(e) => setCopyrightText(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    placeholder="Enter copyright text"
                  />
                </div>
              </div>
            )}
          </SettingsPanel>

          <StorePreview
            storeName={storeName}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            font={font}
            logoUrl={logoUrl}
            navigation={navigation}
            showAnnouncement={showAnnouncement}
            announcementText={announcementText}
            heroEnabled={heroEnabled}
            heroHeading={heroHeading}
            heroSubheading={heroSubheading}
            heroImage={heroImage}
            heroImageFile={heroImageFile}
            heroButtonText={heroButtonText}
            heroButtonUrl={heroButtonUrl}
            featuredEnabled={featuredEnabled}
            featuredHeading={featuredHeading}
            productCount={productCount}
            selectedProducts={selectedProducts}
            footerDescription={footerDescription}
            socialLinks={socialLinks}
            copyrightText={copyrightText}
          />
        </section>
      </div>
    </main>
  );
}
