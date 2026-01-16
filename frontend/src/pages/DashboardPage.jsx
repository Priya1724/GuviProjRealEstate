import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import PropertyCard from '../components/PropertyCard.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 9;

const DashboardPage = () => {
  const [properties, setProperties] = useState([]);
  const [meta, setMeta] = useState({ page: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const fetchMyProperties = useCallback(async (page = 0) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get('/properties/me', { params: { page, size: PAGE_SIZE } });
      setProperties(data.content);
      setMeta({ page: data.page, totalPages: data.totalPages });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load your properties');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyProperties();
  }, [fetchMyProperties]);

  const handleDelete = async (propertyId) => {
    if (!window.confirm('Are you sure you want to delete this property?')) {
      return;
    }
    try {
      await api.delete('/properties/' + propertyId);
      setSuccessMessage('Property deleted successfully');
      fetchMyProperties(meta.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete property');
    }
  };

  const handlePageChange = (direction) => {
    const nextPage = meta.page + direction;
    if (nextPage >= 0 && nextPage < meta.totalPages) {
      fetchMyProperties(nextPage);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">My listings</h1>
          <p className="text-sm text-slate-500">
            Manage your properties, refresh their details, and track approval status in real time.
          </p>
        </div>
        <Link to="/properties/new" className="btn-primary">
          Add new listing
        </Link>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
        Listings require admin approval before they appear publicly. Status updates are highlighted on each card.
      </div>

      {successMessage && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
      )}

      {loading && <Spinner />}

      {!loading && properties.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          You have not created any properties yet.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property}>
            <Link
              className="btn-secondary text-xs font-semibold uppercase tracking-wide"
              to={'/properties/' + property.id + '/edit'}
            >
              Edit
            </Link>
            <button
              className="btn-secondary text-xs font-semibold uppercase tracking-wide text-rose-600 hover:text-rose-700"
              onClick={() => handleDelete(property.id)}
            >
              Delete
            </button>
          </PropertyCard>
        ))}
      </div>

      {meta.totalPages > 1 && (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
          <button
            className="btn-secondary"
            onClick={() => handlePageChange(-1)}
            disabled={meta.page === 0 || loading}
          >
            Previous
          </button>
          <p className="text-sm font-medium text-slate-500">
            Page {meta.page + 1} of {meta.totalPages}
          </p>
          <button
            className="btn-secondary"
            onClick={() => handlePageChange(1)}
            disabled={meta.page + 1 >= meta.totalPages || loading}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
