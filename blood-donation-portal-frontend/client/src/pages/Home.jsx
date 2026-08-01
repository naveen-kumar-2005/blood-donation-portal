import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DonorCard from "../components/DonorCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import BloodGroupFilter from "../components/BloodGroupFilter.jsx";
import Loader from "../components/Loader.jsx";
import { getAllDonors } from "../services/donorService.js";

const Home = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");

  useEffect(() => {
    const fetchDonors = async () => {
      setLoading(true);
      setError("");
      try {
        const params = {};
        if (bloodGroup) params.bloodGroup = bloodGroup;
        params.limit = 8;

        const data = await getAllDonors(params);
        setDonors(data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load donors right now. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, [bloodGroup]);

  const filteredDonors = donors.filter((donor) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return (
      donor.fullName.toLowerCase().includes(term) ||
      donor.city.toLowerCase().includes(term)
    );
  });

  return (
    <div className="page">
      <section className="hero">
        <svg className="hero__pulse" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            className="hero__pulse-line"
            points="0,60 160,60 190,15 220,105 250,60 340,60 370,10 400,110 430,60 800,60"
            fill="none"
          />
        </svg>

        <div className="hero__content">
          <p className="hero__eyebrow">A donor is a vital sign away</p>
          <h1 className="hero__title">
            One donation keeps three vital signs going.
          </h1>
          <p className="hero__subtitle">
            LifeLine connects people who need blood with donors nearby. Search by
            blood group and city, and reach a real person in minutes.
          </p>

          <div className="hero__actions">
            <Link to="/register" className="btn btn--primary">
              Become a donor
            </Link>
            <Link to="/donors" className="btn btn--outline">
              Browse all donors
            </Link>
          </div>

          <div className="hero__search">
            <SearchBar value={search} onChange={setSearch} />
            <BloodGroupFilter value={bloodGroup} onChange={setBloodGroup} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Donors ready to help</h2>
          <Link to="/donors" className="section__link">
            View all &rarr;
          </Link>
        </div>

        {loading && <Loader label="Finding donors" />}

        {!loading && error && <p className="form-error">{error}</p>}

        {!loading && !error && filteredDonors.length === 0 && (
          <p className="empty-state">
            No donors match your search yet. Try a different blood group or city.
          </p>
        )}

        {!loading && !error && filteredDonors.length > 0 && (
          <div className="donor-grid">
            {filteredDonors.map((donor) => (
              <DonorCard key={donor._id} donor={donor} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
