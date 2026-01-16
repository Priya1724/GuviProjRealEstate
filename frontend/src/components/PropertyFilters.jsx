import { useState } from 'react';

const initialFilters = {
  location: '',
  type: '',
  minPrice: '',
  maxPrice: '',
  keywords: ''
};

const PropertyFilters = ({ onSearch }) => {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(filters);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onSearch(initialFilters);
  };

  return (
    <form className="card mb-8" onSubmit={handleSubmit}>
      <div className="card-body space-y-6">
        <div className="flex flex-wrap justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Filter listings</h2>
            <p className="text-sm text-slate-500">Narrow down the marketplace by location, budget, or keywords.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn-secondary" onClick={handleReset}>
              Clear
            </button>
            <button type="submit" className="btn-primary">
              Apply filters
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label className="form-label" htmlFor="location">
              Location
            </label>
            <input
              type="text"
              name="location"
              id="location"
              className="form-control"
              value={filters.location}
              onChange={handleChange}
              placeholder="City or neighborhood"
            />
          </div>
          <div>
            <label className="form-label" htmlFor="type">
              Property type
            </label>
            <select name="type" id="type" className="form-select" value={filters.type} onChange={handleChange}>
              <option value="">Any</option>
              <option value="SALE">For sale</option>
              <option value="RENT">For rent</option>
            </select>
          </div>
          <div>
            <label className="form-label" htmlFor="minPrice">
              Min price
            </label>
            <input
              type="number"
              name="minPrice"
              id="minPrice"
              className="form-control"
              value={filters.minPrice}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
          <div>
            <label className="form-label" htmlFor="maxPrice">
              Max price
            </label>
            <input
              type="number"
              name="maxPrice"
              id="maxPrice"
              className="form-control"
              value={filters.maxPrice}
              onChange={handleChange}
              placeholder="Any"
              min="0"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="form-label" htmlFor="keywords">
              Keywords
            </label>
            <input
              type="text"
              name="keywords"
              id="keywords"
              className="form-control"
              value={filters.keywords}
              onChange={handleChange}
              placeholder="Title or description"
            />
          </div>
        </div>
      </div>
    </form>
  );
};

export default PropertyFilters;
