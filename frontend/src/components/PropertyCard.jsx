const PropertyCard = ({ property, children }) => {
  const formattedPrice = property.price ? property.price.toLocaleString() : 'N/A';

  let statusClasses = 'bg-amber-100 text-amber-700';
  if (property.status === 'APPROVED') {
    statusClasses = 'bg-green-100 text-green-700';
  } else if (property.status === 'REJECTED') {
    statusClasses = 'bg-rose-100 text-rose-700';
  }

  const statusBadgeClass = ['rounded-full px-3 py-1 text-xs font-medium', statusClasses].join(' ');

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={property.imageUrl || 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1200&q=80'}
          alt={property.title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 shadow">
          {property.type}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">{property.title}</h3>
          <p className="text-sm text-slate-500">{property.location}</p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Price</p>
            <p className="text-xl font-semibold text-slate-900">{'$' + formattedPrice}</p>
          </div>
          <span className={statusBadgeClass}>{property.status}</span>
        </div>
        {children && <div className="flex flex-wrap gap-2 pt-2">{children}</div>}
      </div>
    </div>
  );
};

export default PropertyCard;
