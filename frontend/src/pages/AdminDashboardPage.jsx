import { useCallback, useEffect, useState } from 'react';
import api from '../api/axios.js';
import PropertyCard from '../components/PropertyCard.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 9;
const USER_PAGE_SIZE = 10;

const AdminDashboardPage = () => {
  const [pendingProperties, setPendingProperties] = useState([]);
  const [propertyMeta, setPropertyMeta] = useState({ page: 0, totalPages: 0 });
  const [users, setUsers] = useState([]);
  const [userMeta, setUserMeta] = useState({ page: 0, totalPages: 0 });
  const [loadingProperties, setLoadingProperties] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const fetchPendingProperties = useCallback(async (page = 0) => {
    setLoadingProperties(true);
    setError(null);
    try {
      const { data } = await api.get('/admin/properties/pending', { params: { page, size: PAGE_SIZE } });
      setPendingProperties(data.content);
      setPropertyMeta({ page: data.page, totalPages: data.totalPages });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load pending properties');
    } finally {
      setLoadingProperties(false);
    }
  }, []);

  const fetchUsers = useCallback(async (page = 0) => {
    setLoadingUsers(true);
    setError(null);
    try {
      const { data } = await api.get('/admin/users', { params: { page, size: USER_PAGE_SIZE } });
      setUsers(data.content);
      setUserMeta({ page: data.page, totalPages: data.totalPages });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load users');
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  useEffect(() => {
    fetchPendingProperties();
    fetchUsers();
  }, [fetchPendingProperties, fetchUsers]);

  const handleApprove = async (propertyId, approve) => {
    setMessage(null);
    setError(null);
    try {
      await api.post('/admin/properties/' + propertyId + (approve ? '/approve' : '/reject'));
      setMessage('Property ' + (approve ? 'approved' : 'rejected') + ' successfully');
      fetchPendingProperties(propertyMeta.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update property status');
    }
  };

  const handleRoleChange = async (userId, role) => {
    setMessage(null);
    setError(null);
    try {
      await api.put('/admin/users/' + userId + '/role', { role });
      setMessage('User role updated');
      fetchUsers(userMeta.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update user role');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete this user? Their properties will be removed.')) {
      return;
    }
    setMessage(null);
    setError(null);
    try {
      await api.delete('/admin/users/' + userId);
      setMessage('User deleted');
      fetchUsers(userMeta.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete user');
    }
  };

  const propertyPageLabel =
    propertyMeta.totalPages > 0
      ? propertyMeta.page + 1 + ' / ' + propertyMeta.totalPages + ' pages'
      : 'No pending listings';

  const userPageLabel =
    userMeta.totalPages > 0
      ? userMeta.page + 1 + ' / ' + userMeta.totalPages + ' pages'
      : 'No users to display';

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-900">Admin console</h1>
        <p className="text-sm text-slate-500">Approve listings, manage users, and keep RealNest healthy.</p>
      </div>

      {message && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
      )}

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Pending property approvals</h2>
          <p className="text-sm text-slate-500">{propertyPageLabel}</p>
        </div>

        {loadingProperties && <Spinner />}

        {!loadingProperties && pendingProperties.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            All caught up! No listings awaiting approval.
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {pendingProperties.map((property) => (
            <PropertyCard key={property.id} property={property}>
              <button
                className="btn-primary text-xs font-semibold uppercase tracking-wide"
                onClick={() => handleApprove(property.id, true)}
              >
                Approve
              </button>
              <button
                className="btn-secondary text-xs font-semibold uppercase tracking-wide text-rose-600 hover:text-rose-700"
                onClick={() => handleApprove(property.id, false)}
              >
                Reject
              </button>
            </PropertyCard>
          ))}
        </div>

        {propertyMeta.totalPages > 1 && (
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
            <button
              className="btn-secondary"
              onClick={() => fetchPendingProperties(Math.max(propertyMeta.page - 1, 0))}
              disabled={propertyMeta.page === 0 || loadingProperties}
            >
              Previous
            </button>
            <p className="text-sm font-medium text-slate-500">
              Page {propertyMeta.page + 1} of {propertyMeta.totalPages}
            </p>
            <button
              className="btn-secondary"
              onClick={() => fetchPendingProperties(propertyMeta.page + 1)}
              disabled={propertyMeta.page + 1 >= propertyMeta.totalPages || loadingProperties}
            >
              Next
            </button>
          </div>
        )}
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">User management</h2>
          <p className="text-sm text-slate-500">{userPageLabel}</p>
        </div>

        <div className="card">
          <div className="card-body">
            {loadingUsers ? (
              <Spinner />
            ) : (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td className="px-4 py-3 font-medium text-slate-700">{user.name}</td>
                        <td className="px-4 py-3 text-slate-500">{user.email}</td>
                        <td className="px-4 py-3">
                          <select
                            className="form-select text-sm"
                            value={user.role}
                            onChange={(event) => handleRoleChange(user.id, event.target.value)}
                          >
                            <option value="ROLE_CUSTOMER">Customer</option>
                            <option value="ROLE_ADMIN">Admin</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            className="btn-secondary text-xs font-semibold uppercase tracking-wide text-rose-600 hover:text-rose-700"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {userMeta.totalPages > 1 && (
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
            <button
              className="btn-secondary"
              onClick={() => fetchUsers(Math.max(userMeta.page - 1, 0))}
              disabled={userMeta.page === 0 || loadingUsers}
            >
              Previous
            </button>
            <p className="text-sm font-medium text-slate-500">
              Page {userMeta.page + 1} of {userMeta.totalPages}
            </p>
            <button
              className="btn-secondary"
              onClick={() => fetchUsers(userMeta.page + 1)}
              disabled={userMeta.page + 1 >= userMeta.totalPages || loadingUsers}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminDashboardPage;


