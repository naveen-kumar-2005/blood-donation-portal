const About = () => {
  return (
    <div className="page">
      <section className="about">
        <p className="auth-card__eyebrow">About</p>
        <h1 className="section__title">Why LifeLine exists</h1>

        <p className="about__text">
          LifeLine is a community blood donation portal. It gives donors a simple
          way to make themselves findable, and gives people who need blood a fast
          way to search by blood group, city, or name instead of relying on word
          of mouth in an emergency.
        </p>

        <div className="about__grid">
          <div className="about__item">
            <h3>Register</h3>
            <p>Create an account and add your donor profile with your blood group and location.</p>
          </div>
          <div className="about__item">
            <h3>Get found</h3>
            <p>Mark yourself available, and anyone searching your city or blood group can find you.</p>
          </div>
          <div className="about__item">
            <h3>Stay in control</h3>
            <p>Update or remove your listing at any time from your dashboard.</p>
          </div>
        </div>

        <p className="about__text">
          This project is built for learning and demonstration purposes, showing
          a complete MERN-stack flow from authentication to CRUD operations on a
          real-world, socially useful dataset.
        </p>
      </section>
    </div>
  );
};

export default About;
