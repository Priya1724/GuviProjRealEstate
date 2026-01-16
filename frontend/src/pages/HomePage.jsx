import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import PropertyFilters from '../components/PropertyFilters.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 9;

const sanitizeFilters = (filters) => {
  const cleaned = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      cleaned[key] = value;
    }
  });
  return cleaned;
};

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [meta, setMeta] = useState({ page: 0, totalPages: 0, totalElements: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeFilters, setActiveFilters] = useState({});

  const fetchProperties = useCallback(
    async (page = 0, filters = activeFilters) => {
      setLoading(true);
      setError(null);
      try {
        let response;
        if (filters && Object.keys(filters).length > 0) {
          response = await api.get('/properties/search', {
            params: { ...filters, page, size: PAGE_SIZE }
          });
        } else {
          response = await api.get('/properties', { params: { page, size: PAGE_SIZE } });
        }
        setProperties(response.data.content);
        setMeta({
          page: response.data.page,
          totalPages: response.data.totalPages,
          totalElements: response.data.totalElements
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load properties');
      } finally {
        setLoading(false);
      }
    },
    [activeFilters]
  );

  useEffect(() => {
    fetchProperties(0, activeFilters);
  }, [fetchProperties, activeFilters]);

  const handleSearch = (filters) => {
    const cleaned = sanitizeFilters(filters);
    setActiveFilters(cleaned);
    fetchProperties(0, cleaned);
  };

  const handlePageChange = (direction) => {
    const nextPage = meta.page + direction;
    if (nextPage >= 0 && nextPage < meta.totalPages) {
      fetchProperties(nextPage, activeFilters);
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            Modern living
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">Discover spaces tailored for you</h1>
          <p className="max-w-2xl text-sm text-slate-500 md:text-base">
            Browse a curated selection of verified properties across the city. Filter by location, price, or property type to find your next home or investment.
          </p>
        </div>
        <Link to="/properties/new" className="btn-primary">
          List a property
        </Link>
      </div>

      <PropertyFilters onSearch={handleSearch} />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {loading && <Spinner />}

      {!loading && !error && properties.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          No properties found. Try adjusting your filters.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property}>
            <Link
              to={'/properties/' + property.id}
              className="btn-secondary text-xs font-semibold uppercase tracking-wide"
            >
              View details
            </Link>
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

export default HomePage;
