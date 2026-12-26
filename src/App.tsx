import { useState } from 'react';

export function App() {
  const [coupon, setCoupon] = useState('');
  const [applied, setApplied] = useState(false);

  const subtotal = 120;
  const discount = applied ? 24 : 0;
  const total = subtotal - discount;

  return (
    <main className="mx-auto max-w-xl space-y-6 px-6 py-10">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Checkout Summary</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Cypress visual regression via a custom <code>cy.snap()</code> command and Get Snappy's HTTP wire contract.
        </p>
      </header>

      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex justify-between text-sm">
          <span>Annual Team Plan</span>
          <span className="font-mono">${subtotal}.00</span>
        </div>
        {applied && (
          <div className="flex justify-between text-sm text-emerald-600 dark:text-emerald-400">
            <span>Promo ({coupon.toUpperCase()})</span>
            <span className="font-mono">-${discount}.00</span>
          </div>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-semibold dark:border-slate-800">
          <span>Total due</span>
          <span className="font-mono">${total}.00</span>
        </div>

        <form
          className="flex gap-2 pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (coupon.trim()) setApplied(true);
          }}
        >
          <input
            type="text"
            aria-label="Promo code"
            placeholder="Enter promo code"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Apply
          </button>
        </form>
      </section>
    </main>
  );
}
