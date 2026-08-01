import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DonorCard from "../components/DonorCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import BloodGroupFilter from "../components/BloodGroupFilter.jsx";
import Loader from "../components/Loader.jsx";
import useAuth from "../hooks/useAuth.js";
import { getAllDonors, deleteDonor } from "../services/donorService.js";

const Donors = () => {
  const { user, isAuthenticated } = useAuth();

  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [actionError, setActionError] = useState("");

  const fetchDonors = async () => {
    setLoading(true);
    setError("");
    try {
      const params = { limit: 50 };
      if (bloodGroup) params.bloodGroup = bloodGroup;

      const data = await getAllDonors(params);
      setDonors(data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load donors right now."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bloodGroup]);

  const filteredDonors = donors.filter((donor) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return (
      donor.fullName.toLowerCase().includes(term) ||
      donor.city.toLowerCase().includes(term)
    );
  });

  const handleDelete = async (donorId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this donor profile? This cannot be undone."
    );
    if (!confirmed) return;

    setDeletingId(donorId);
    setActionError("");
    try {
      await deleteDonor(donorId);
      setDonors((prev) => prev.filter((donor) => donor._id !== donorId));
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Could not delete this donor profile."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="page">
      <section className="section__header section__header--stack">
        <div>
          <p className="auth-card__eyebrow">Directory</p>
          <h1 className="section__title">All donors</h1>
        </div>

        <div className="hero__search hero__search--inline">
          <SearchBar value={search} onChange={setSearch} />
          <BloodGroupFilter value={bloodGroup} onChange={setBloodGroup} />
        </div>
      </section>

      {actionError && <p className="form-error">{actionError}</p>}

      {loading && <Loader label="Loading donors" />}

      {!loading && error && <p className="form-error">{error}</p>}

      {!loading && !error && filteredDonors.length === 0 && (
        <p className="empty-state">
          No donors match your search. Try clearing the filters.
        </p>
      )}

      {!loading && !error && filteredDonors.length > 0 && (
        <div className="donor-grid">
          {filteredDonors.map((donor) => {
            const isOwner =
              isAuthenticated &&
              (donor.userId?._id === user?.id || donor.userId === user?.id);

            return (
              <div className="donor-grid__item" key={donor._id}>
                <DonorCard donor={donor} />
                {isOwner && (
                  <div className="donor-grid__actions">
                    <Link to={`/edit-donor/${donor._id}`} className="btn btn--outline btn--small">
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="btn btn--danger btn--small"
                      onClick={() => handleDelete(donor._id)}
                      disabled={deletingId === donor._id}
                    >
                      {deletingId === donor._id ? "Deleting…" : "Delete"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Donors;
