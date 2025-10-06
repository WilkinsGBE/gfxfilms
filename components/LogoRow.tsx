export function LogoRow() {
  const items = [
    { name: 'YouTube', svg: (
      <svg width="72" height="24" viewBox="0 0 72 24" aria-hidden="true" className="opacity-70"><rect width="72" height="24" rx="4" fill="white" opacity=".1"/></svg>
    ) },
    { name: 'TikTok', svg: (
      <svg width="64" height="24" viewBox="0 0 64 24" aria-hidden="true" className="opacity-70"><rect width="64" height="24" rx="4" fill="white" opacity=".1"/></svg>
    ) },
    { name: 'Instagram', svg: (
      <svg width="84" height="24" viewBox="0 0 84 24" aria-hidden="true" className="opacity-70"><rect width="84" height="24" rx="4" fill="white" opacity=".1"/></svg>
    ) },
    { name: 'Shopify', svg: (
      <svg width="72" height="24" viewBox="0 0 72 24" aria-hidden="true" className="opacity-70"><rect width="72" height="24" rx="4" fill="white" opacity=".1"/></svg>
    ) },
  ];
  return (
    <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center">
      {items.map((it) => (
        <div key={it.name} className="h-8 flex items-center" aria-label={it.name} role="img">{it.svg}</div>
      ))}
    </div>
  );
}

