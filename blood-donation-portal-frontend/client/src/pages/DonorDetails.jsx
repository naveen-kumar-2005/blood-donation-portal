import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import useAuth from "../hooks/useAuth.js";
import { getDonorById, deleteDonor } from "../services/donorService.js";

const DonorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [donor, setDonor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    const fetchDonor = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getDonorById(id);
        setDonor(data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load this donor profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDonor();
  }, [id]);

  const isOwner =
    isAuthenticated &&
    donor &&
    (donor.userId?._id === user?.id || donor.userId === user?.id);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this donor profile? This cannot be undone."
    );
    if (!confirmed) return;

    setDeleting(true);
    setDeleteError("");
    try {
      await deleteDonor(id);
      navigate("/donors");
    } catch (err) {
      setDeleteError(
        err.response?.data?.message || "Could not delete this donor profile."
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page page--center">
        <Loader label="Loading donor" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page page--center">
        <p className="form-error">{error}</p>
        <Link to="/donors" className="btn btn--outline">Back to donors</Link>
      </div>
    );
  }

  if (!donor) return null;

  return (
    <div className="page">
      <section className="detail-card">
        <div className="detail-card__top">
          <span className="donor-card__blood-group donor-card__blood-group--large">
            {donor.bloodGroup}
          </span>
          <span
            className={`donor-card__status ${
              donor.available
                ? "donor-card__status--available"
                : "donor-card__status--unavailable"
            }`}
          >
            {donor.available ? "Available" : "Unavailable"}
          </span>
        </div>

        <h1 className="detail-card__name">{donor.fullName}</h1>

        <dl className="detail-list">
          <div className="detail-list__row">
            <dt>Age</dt>
            <dd>{donor.age}</dd>
          </div>
          <div className="detail-list__row">
            <dt>Gender</dt>
            <dd>{donor.gender}</dd>
          </div>
          <div className="detail-list__row">
            <dt>Phone</dt>
            <dd>{donor.phone}</dd>
          </div>
          <div className="detail-list__row">
            <dt>City</dt>
            <dd>{donor.city}</dd>
          </div>
          <div className="detail-list__row">
            <dt>State</dt>
            <dd>{donor.state}</dd>
          </div>
          <div className="detail-list__row">
            <dt>Address</dt>
            <dd>{donor.address}</dd>
          </div>
          <div className="detail-list__row">
            <dt>Last donation</dt>
            <dd>
              {donor.lastDonationDate
                ? new Date(donor.lastDonationDate).toLocaleDateString()
                : "Not on record"}
            </dd>
          </div>
        </dl>

        {deleteError && <p className="form-error">{deleteError}</p>}

        <div className="detail-card__actions">
          <Link to="/donors" className="btn btn--outline">Back to donors</Link>
          {isOwner && (
            <>
              <Link to={`/edit-donor/${donor._id}`} className="btn btn--primary">
                Edit profile
              </Link>
              <button
                type="button"
                className="btn btn--danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting…" : "Delete profile"}
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default DonorDetails;
