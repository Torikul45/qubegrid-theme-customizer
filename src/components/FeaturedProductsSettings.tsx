export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface FeaturedProductsSettingsProps {
  enabled: boolean;
  onEnabledChange: (value: boolean) => void;
  heading: string;
  onHeadingChange: (value: string) => void;
  productCount: number;
  onProductCountChange: (value: number) => void;
  selectedProducts: number[];
  onSelectedProductsChange: (value: number[]) => void;
}

export const availableProducts: Product[] = [
  {
    id: 1,
    name: "Classic T-Shirt",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Leather Bag",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&utm_source=unsplash&utm_medium=referral&utm_campaign=api-credit",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
  },
];

export default function FeaturedProductsSettings({
  enabled,
  onEnabledChange,
  heading,
  onHeadingChange,
  productCount,
  onProductCountChange,
  selectedProducts,
  onSelectedProductsChange,
}: FeaturedProductsSettingsProps) {
  const toggleProduct = (id: number) => {
    const updated = selectedProducts.includes(id)
      ? selectedProducts.filter((productId) => productId !== id)
      : [...selectedProducts, id];

    onSelectedProductsChange(updated);
  };

  return (
    <div className="space-y-6">
      <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4 text-sm font-medium">
        Enable Featured Products
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onEnabledChange(e.target.checked)}
          className="h-5 w-5 accent-indigo-600"
        />
      </label>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Section Heading
        </label>
        <input
          value={heading}
          onChange={(e) => onHeadingChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Featured Products"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Number of Products
        </label>
        <select
          value={productCount}
          onChange={(e) => onProductCountChange(Number(e.target.value))}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value={1}>1 Product</option>
          <option value={2}>2 Products</option>
          <option value={3}>3 Products</option>
          <option value={4}>4 Products</option>
        </select>
      </div>

      <div>
        <p className="mb-3 text-sm font-medium">Select Products</p>

        <div className="space-y-3">
          {availableProducts.map((product) => (
            <label
              key={product.id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
            >
              <input
                type="checkbox"
                checked={selectedProducts.includes(product.id)}
                onChange={() => toggleProduct(product.id)}
                className="h-4 w-4 accent-indigo-600"
              />

              <span className="flex-1 text-sm">{product.name}</span>

              <span className="text-sm text-slate-500">${product.price}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
