'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const nav = [
  ['Dashboard', '/dashboard'],
  ['Clients', '/clients'],
  ['Suppliers', '/suppliers'],
  ['Quotations', '/quotations'],
  ['Bookings', '/bookings'],
  ['Accounting', '/accounting'],
  ['Notifications', '/notifications'],
] as const;

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="mx-auto grid min-h-screen max-w-7xl gap-4 p-4 md:grid-cols-[220px_1fr]">
      <aside className="rounded-xl border bg-white p-4">
        <p className="mb-3 text-lg font-semibold">Travel Agency</p>
        <nav className="space-y-1">
          {nav.map(([label, href]) => (
            <Link
              className={`block rounded px-3 py-2 text-sm ${pathname === href ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="rounded-xl border bg-white p-4">{children}</main>
    </div>
  );
}
