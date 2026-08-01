import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import { getDonorById, updateDonor } from "../services/donorService.js";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const EditDonor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const fetchDonor = async () => {
      setLoading(true);
      setLoadError("");
      try {
        const data = await getDonorById(id);
        const donor = data.data;
        setFormData({
          fullName: donor.fullName || "",
          age: donor.age || "",
          gender: donor.gender || "",
          bloodGroup: donor.bloodGroup || "",
          phone: donor.phone || "",
          city: donor.city || "",
          state: donor.state || "",
          address: donor.address || "",
          lastDonationDate: donor.lastDonationDate
            ? donor.lastDonationDate.substring(0, 10)
            : "",
          available: donor.available,
        });
      } catch (err) {
        setLoadError(
          err.response?.data?.message || "Could not load this donor profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDonor();
  }, [id]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";

    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (formData.age < 18 || formData.age > 65) {
      newErrors.age = "Donor age must be between 18 and 65";
    }

    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.bloodGroup) newErrors.bloodGroup = "Blood group is required";

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9+\-\s]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    setSaving(true);
    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        lastDonationDate: formData.lastDonationDate || null,
      };
      await updateDonor(id, payload);
      navigate(`/donors/${id}`);
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || "Could not update the donor profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page page--center">
        <Loader label="Loading donor profile" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="page page--center">
        <p className="form-error">{loadError}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="form-page">
        <p className="auth-card__eyebrow">Donor profile</p>
        <h1 className="section__title">Edit donor</h1>
        <p className="hero__subtitle">Update details so your listing stays accurate.</p>

        <form className="form form--grid" onSubmit={handleSubmit} noValidate>
          <div className="form__group">
            <label htmlFor="fullName" className="form__label">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className="form__input"
              value={formData.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <span className="form__error">{errors.fullName}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="age" className="form__label">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              min="18"
              max="65"
              className="form__input"
              value={formData.age}
              onChange={handleChange}
            />
            {errors.age && <span className="form__error">{errors.age}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="gender" className="form__label">Gender</label>
            <select
              id="gender"
              name="gender"
              className="form__input"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <span className="form__error">{errors.gender}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="bloodGroup" className="form__label">Blood group</label>
            <select
              id="bloodGroup"
              name="bloodGroup"
              className="form__input"
              value={formData.bloodGroup}
              onChange={handleChange}
            >
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
            {errors.bloodGroup && <span className="form__error">{errors.bloodGroup}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="phone" className="form__label">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="form__input"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="form__error">{errors.phone}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="city" className="form__label">City</label>
            <input
              id="city"
              name="city"
              type="text"
              className="form__input"
              value={formData.city}
              onChange={handleChange}
            />
            {errors.city && <span className="form__error">{errors.city}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="state" className="form__label">State</label>
            <input
              id="state"
              name="state"
              type="text"
              className="form__input"
              value={formData.state}
              onChange={handleChange}
            />
            {errors.state && <span className="form__error">{errors.state}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="lastDonationDate" className="form__label">Last donation date</label>
            <input
              id="lastDonationDate"
              name="lastDonationDate"
              type="date"
              className="form__input"
              value={formData.lastDonationDate}
              onChange={handleChange}
            />
          </div>

          <div className="form__group form__group--full">
            <label htmlFor="address" className="form__label">Address</label>
            <textarea
              id="address"
              name="address"
              className="form__input form__textarea"
              value={formData.address}
              onChange={handleChange}
              rows={3}
            />
            {errors.address && <span className="form__error">{errors.address}</span>}
          </div>

          <div className="form__group form__group--full form__checkbox-row">
            <input
              id="available"
              name="available"
              type="checkbox"
              checked={formData.available}
              onChange={handleChange}
            />
            <label htmlFor="available">I am currently available to donate</label>
          </div>

          {submitError && (
            <p className="form-error form__group--full">{submitError}</p>
          )}

          <div className="form__group form__group--full">
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? "Updating…" : "Update donor profile"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default EditDonor;
