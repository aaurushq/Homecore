import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, PackageCheck, Search, Truck } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const STAGES = ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'] as const;

export const TrackOrderPage: React.FC = () => {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const initialId = params.get('id') || orders[0]?.id || 'HC-2026-8419';
  const [queryId, setQueryId] = useState(initialId);

  const matched = orders.find((o) => o.id.toLowerCase() === queryId.trim().toLowerCase());
  const stageIdx = matched ? STAGES.indexOf(matched.status) : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[#B87333]">
          Live Fulfillment Status
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Track Your Homecores Order</h1>
        <p className="text-sm text-[#5C5B57]">
          Enter your Order ID (sample active order: <strong>HC-2026-8419</strong>)
        </p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="bg-white rounded-2xl border border-black/10 p-3 flex gap-2 max-w-xl mx-auto"
      >
        <Search className="w-5 h-5 text-[#B87333] ml-2 self-center" />
        <input
          type="text"
          value={queryId}
          onChange={(e) => setQueryId(e.target.value)}
          placeholder="Enter Order ID e.g. HC-2026-8419"
          className="flex-1 text-sm font-semibold focus:outline-none"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-[#141414] text-white text-xs font-bold uppercase tracking-wider"
        >
          Track
        </button>
      </form>

      {matched ? (
        <div className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B87333]">
                Order {matched.id}
              </p>
              <h2 className="text-xl font-extrabold mt-0.5 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#B87333]" />
                {matched.status} — {matched.estimatedDelivery}
              </h2>
              <p className="text-xs text-[#5C5B57] mt-1">Placed on {matched.createdAt}</p>
            </div>
            <div className="text-sm font-extrabold">{formatINR(matched.total)}</div>
          </div>

          {/* Progress Steps */}
          <div className="grid grid-cols-5 gap-2">
            {STAGES.map((st, idx) => {
              const reached = idx <= stageIdx;
              return (
                <div key={st} className="text-center space-y-2">
                  <div
                    className={`h-2 rounded-full ${
                      reached ? 'bg-[#B87333]' : 'bg-black/10'
                    }`}
                  />
                  <div className="flex items-center justify-center gap-1 text-[11px] font-bold">
                    {reached && <CheckCircle2 className="w-3.5 h-3.5 text-[#B87333]" />}
                    <span className={reached ? 'text-[#141414]' : 'text-[#5C5B57]'}>{st}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-3 pt-2">
            {matched.items.map((item) => (
              <div
                key={item.productId + item.variantLabel}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF9F6]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{item.name}</p>
                  <p className="text-xs text-[#5C5B57]">
                    {item.variantLabel} × {item.quantity}
                  </p>
                </div>
                <div className="text-sm font-bold">{formatINR(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-black/10 p-10 text-center space-y-2">
          <PackageCheck className="w-8 h-8 text-[#B87333] mx-auto" />
          <p className="font-bold">No order found with ID "{queryId}"</p>
          <p className="text-xs text-[#5C5B57]">
            Try checking the Order ID from your confirmation screen or use{' '}
            <button
              type="button"
              onClick={() => setQueryId('HC-2026-8419')}
              className="underline font-bold text-[#141414]"
            >
              HC-2026-8419
            </button>
            .
          </p>
        </div>
      )}
    </div>
  );
};
