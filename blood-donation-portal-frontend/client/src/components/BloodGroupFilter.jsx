const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const BloodGroupFilter = ({ value, onChange }) => {
  return (
    <select
      className="blood-filter"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter by blood group"
    >
      <option value="">All blood groups</option>
      {BLOOD_GROUPS.map((group) => (
        <option key={group} value={group}>
          {group}
        </option>
      ))}
    </select>
  );
};

export default BloodGroupFilter;
