const items = ['Dashboard', 'Clients', 'Packages', 'Quotations'];

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="w-52 rounded-xl bg-white p-4 shadow">
      <nav className="space-y-2">
        {items.map((item) => (
          <button
            className={`w-full rounded-md px-3 py-2 text-left ${
              activeView === item ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'
            }`}
            key={item}
            onClick={() => onNavigate(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
