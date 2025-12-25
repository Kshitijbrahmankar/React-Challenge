import React, { useEffect, useMemo, useState } from "react";
import { Products as allProducts } from "../data/data.js";

const priceRanges = [
  { key: "all", label: "All Prices" },
  { key: "under-1000", label: "Under ₹1,000", test: (p) => p.price < 1000 },
  { key: "1000-3000", label: "₹1,000 - ₹3,000", test: (p) => p.price >= 1000 && p.price <= 3000 },
  { key: "3000-7000", label: "₹3,000 - ₹7,000", test: (p) => p.price > 3000 && p.price <= 7000 },
  { key: "7000", label: "₹7,000+", test: (p) => p.price > 7000 },
];

const ProductCard = ({ p }) => {
  return (
    <div className="bg-black rounded-lg overflow-hidden shadow-lg ring-1 ring-white/5">
      <h1>Products</h1>
      <div className="relative h-44 bg-slate-800">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
        <span className="absolute left-3 top-3 bg-white/10 text-white text-xs px-2 py-1 rounded-md">{p.brand}</span>
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg">{p.name}</h3>
        <p className="text-slate-300 text-sm mt-1">{p.category}</p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-white font-bold text-lg">₹{p.price}</div>
            <div className="text-yellow-400 text-sm mt-1">★ {p.rating}</div>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-md font-medium">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

const ProductPage = () => {
  const [brand, setBrand] = useState("All Brands");
  const [category, setCategory] = useState("All Categories");
  const [priceKey, setPriceKey] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 8;

  const brands = useMemo(() => ["All Brands", ...Array.from(new Set(allProducts.map((p) => p.brand)))], []);
  const categories = useMemo(() => ["All Categories", ...Array.from(new Set(allProducts.map((p) => p.category)))], []);

  const filtered = useMemo(() => {
    let res = allProducts.slice();
    if (brand !== "All Brands") res = res.filter((p) => p.brand === brand);
    if (category !== "All Categories") res = res.filter((p) => p.category === category);
    if (priceKey && priceKey !== "all") {
      const pr = priceRanges.find((r) => r.key === priceKey);
      if (pr && pr.test) res = res.filter(pr.test);
    }
    return res;
  }, [brand, category, priceKey]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);


  useEffect(() => setPage(1), [brand, category, priceKey]);

  return (
    <div className="min-h-screen px-8 py-8">
      <h1 className="text-3xl font-semibold text-white mb-2">Products</h1>
      <p className="text-slate-300 mb-6">Browse and filter products ({allProducts.length} products)</p>

      <div className="bg-black/50 p-6 rounded-lg ring-1 ring-white/5 mb-6">
        <h2 className="text-white font-medium mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Brand</label>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full bg-transparent border border-slate-700 rounded-md px-3 py-2 text-white">
              {brands.map((b) => (
                <option value={b} key={b} className="bg-slate-900 text-white">{b}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-300 text-sm mb-2 block">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-transparent border border-slate-700 rounded-md px-3 py-2 text-white">
              {categories.map((c) => (
                <option value={c} key={c} className="bg-slate-900 text-white">{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-300 text-sm mb-2 block">Price Range</label>
            <select value={priceKey} onChange={(e) => setPriceKey(e.target.value)} className="w-full bg-transparent border border-slate-700 rounded-md px-3 py-2 text-white">
              {priceRanges.map((r) => (
                <option value={r.key} key={r.key} className="bg-slate-900 text-white">{r.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>


      <div className="mt-8 flex items-center justify-between">
        <div className="text-slate-300">Showing {Math.min((page - 1) * perPage + 1, filtered.length)} - {Math.min(page * perPage, filtered.length)} of {filtered.length} results</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage((s) => Math.max(1, s - 1))} className="px-3 py-2 bg-white/5 text-white rounded-md" disabled={page === 1}>
            Prev
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)} className={`px-3 py-2 rounded-md ${page === i + 1 ? 'bg-white text-black' : 'bg-white/5 text-white'}`}>
              {i + 1}
            </button>
          ))}

          <button onClick={() => setPage((s) => Math.min(totalPages, s + 1))} className="px-3 py-2 bg-white/5 text-white rounded-md" disabled={page === totalPages}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;