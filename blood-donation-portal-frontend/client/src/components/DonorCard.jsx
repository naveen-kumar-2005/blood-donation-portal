import { Link } from "react-router-dom";

const DonorCard = ({ donor }) => {
  const { _id, fullName, bloodGroup, city, state, phone, available } = donor;

  return (
    <article className="donor-card">
      <div className="donor-card__top">
        <span className="donor-card__blood-group">{bloodGroup}</span>
        <span
          className={`donor-card__status ${
            available ? "donor-card__status--available" : "donor-card__status--unavailable"
          }`}
        >
          {available ? "Available" : "Unavailable"}
        </span>
      </div>

      <h3 className="donor-card__name">{fullName}</h3>
      <p className="donor-card__location">
        {city}
        {state ? `, ${state}` : ""}
      </p>
      <p className="donor-card__phone">{phone}</p>

      <Link to={`/donors/${_id}`} className="donor-card__link">
        View details
      </Link>
    </article>
  );
};

export default DonorCard;
