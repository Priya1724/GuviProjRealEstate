import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios.js';
import Spinner from '../components/Spinner.jsx';

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await api.get('/properties/' + id);
        setProperty(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Property not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
        {error}
      </div>
    );
  }

  if (!property) {
    return null;
  }

  const formattedPrice = property.price ? property.price.toLocaleString() : 'N/A';

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-3xl">
        <img
          src={property.imageUrl || 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1600&q=80'}
          className="h-96 w-full object-cover"
          alt={property.title}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="card">
          <div className="card-body space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {property.type}
              </span>
              <h1 className="text-3xl font-semibold text-slate-900">{property.title}</h1>
              <p className="text-sm text-slate-500">{property.location}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wide text-slate-400">Price</p>
                <p className="text-2xl font-semibold text-slate-900">{'$' + formattedPrice}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wide text-slate-400">Status</p>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {property.status}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wide text-slate-400">Listed on</p>
                <p className="text-sm font-medium text-slate-600">
                  {property.dateListed ? new Date(property.dateListed).toLocaleDateString() : '—'}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">About this property</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{property.description}</p>
            </div>
          </div>
        </div>

        <aside className="card h-fit">
          <div className="card-body space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">Contact details</h3>
            <div className="space-y-3 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-slate-900">Listed by:</span> {property.owner?.name}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Email:</span> {property.contactEmail || property.owner?.email}
              </p>
              {property.contactPhone && (
                <p>
                  <span className="font-semibold text-slate-900">Phone:</span> {property.contactPhone}
                </p>
              )}
            </div>
            <p className="rounded-2xl bg-slate-100 p-4 text-xs text-slate-500">
              Listings remain hidden from the public until approved by an administrator. Keep your contact information up to date for faster communication.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetailsPage;
