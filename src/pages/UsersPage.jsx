import React, { useMemo, useState } from "react";
import { users as allUsers } from "../data/data.js";

const ratingOptions = [
  { key: "all", label: "All Ratings" },
  { key: "4.5", label: "4.5+", test: (u) => u.rating >= 4.5 },
  { key: "4.0", label: "4.0+", test: (u) => u.rating >= 4.0 },
  { key: "3.0", label: "3.0+", test: (u) => u.rating >= 3.0 },
  { key: "below-3", label: "Below 3.0", test: (u) => u.rating < 3.0 },
];

const UserCard = ({ user }) => {
  return (
    <div className="bg-black/60 rounded-lg p-4 ring-1 ring-white/5 shadow-md">
      <div className="flex items-start gap-4">
        <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-semibold">{user.name}</h3>
            <div className="flex items-center gap-2 text-yellow-400">★ <span className="text-white ml-1">{user.rating}</span></div>
          </div>

          <div className="mt-3 text-slate-300 text-sm space-y-2">
            <div className="flex items-center gap-2"><span className="text-xs">📧</span> {user.email}</div>
            <div className="flex items-center gap-2"><span className="text-xs">📱</span> {user.phone}</div>
            <div className="flex items-center gap-2"><span className="text-xs">📦</span> {user.totalOrders} orders</div>
            <div className="flex items-center gap-2"><span className="text-xs">🗓️</span> Joined {user.joinedDate}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const UserPage = () => {
  const [ratingKey, setRatingKey] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = useMemo(() => {
    if (!ratingKey || ratingKey === "all") return allUsers.slice();
    const opt = ratingOptions.find((o) => o.key === ratingKey);
    if (!opt || !opt.test) return allUsers.slice();
    return allUsers.filter(opt.test);
  }, [ratingKey]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  React.useEffect(() => setPage(1), [ratingKey]);

  return (
    <div className="min-h-screen px-8 py-8">
      <h1 className="text-3xl font-semibold text-white mb-2">Users</h1>
      <p className="text-slate-300 mb-6">Manage and filter users ({allUsers.length} users)</p>

      <div className="bg-black/50 p-6 rounded-lg ring-1 ring-white/5 mb-6">
        <h2 className="text-white font-medium mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-slate-300 text-sm mb-2 block">User Rating</label>
            <select value={ratingKey} onChange={(e) => setRatingKey(e.target.value)} className="w-full bg-transparent border border-slate-700 rounded-md px-3 py-2 text-white">
              {ratingOptions.map((r) => (
                <option key={r.key} value={r.key} className="bg-slate-900 text-white">{r.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="text-slate-300">Showing {Math.min((page - 1) * perPage + 1, filtered.length)} - {Math.min(page * perPage, filtered.length)} of {filtered.length} users</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage((s) => Math.max(1, s - 1))} className="px-3 py-2 bg-white/5 text-white rounded-md" disabled={page === 1}>Prev</button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)} className={`px-3 py-2 rounded-md ${page === i + 1 ? 'bg-white text-black' : 'bg-white/5 text-white'}`}>{i + 1}</button>
          ))}
          <button onClick={() => setPage((s) => Math.min(totalPages, s + 1))} className="px-3 py-2 bg-white/5 text-white rounded-md" disabled={page === totalPages}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default UserPage;