function Contact() {
  const phone = "22670123456";
  const email = "contact@agriweb.bf";
  const address = "Ouagadougou, Burkina Faso";

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Contactez-nous</h2>
        <p style={styles.subtitle}>Nous sommes à votre écoute pour toute demande d'information</p>
        
        <div style={styles.contactGrid}>
          <div style={styles.contactCard}>
            <div style={styles.iconContainer}>
              <span style={styles.icon}>📞</span>
            </div>
            <h3 style={styles.cardTitle}>Téléphone</h3>
            <p style={styles.cardText}><a href={`tel:${phone}`} style={styles.link}>{phone}</a></p>
            <p style={styles.cardText}><a href={`https://wa.me/${phone}`} style={styles.link}>Écrire sur WhatsApp</a></p>
          </div>

          <div style={styles.contactCard}>
            <div style={styles.iconContainer}>
              <span style={styles.icon}>✉️</span>
            </div>
            <h3 style={styles.cardTitle}>Email</h3>
            <p style={styles.cardText}><a href={`mailto:${email}`} style={styles.link}>{email}</a></p>
          </div>

          <div style={styles.contactCard}>
            <div style={styles.iconContainer}>
              <span style={styles.icon}>📍</span>
            </div>
            <h3 style={styles.cardTitle}>Adresse</h3>
            <p style={styles.cardText}>{address}</p>
          </div>

          <div style={styles.contactCard}>
            <div style={styles.iconContainer}>
              <span style={styles.icon}>🕒</span>
            </div>
            <h3 style={styles.cardTitle}>Heures d'ouverture</h3>
            <div style={styles.hoursContainer}>
              <div style={styles.hourItem}>
                <span style={styles.day}>Lundi - Vendredi</span>
                <span style={styles.hours}>08:00 - 18:00</span>
              </div>
              <div style={styles.hourItem}>
                <span style={styles.day}>Samedi</span>
                <span style={styles.hours}>09:00 - 13:00</span>
              </div>
              <div style={styles.hourItem}>
                <span style={styles.day}>Dimanche</span>
                <span style={styles.hours}>Fermé</span>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.mapContainer}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3883.365315016032!2d-1.519085684770943!3d12.36559119130315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe2fbfb3b9c6b7b3d%3A0x9c7c9b7b9b9b9b9b9!2sOuagadougou!5e0!3m2!1sfr!2sbf!4v1620000000000!5m2!1sfr!2sbf"
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: '8px' }}
            allowFullScreen=""
            loading="lazy"
            title="Carte de localisation"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '4rem 1rem',
    backgroundColor: '#e8f5e9',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    color: '#2e7d32',
    marginBottom: '1rem',
    fontSize: '2.5rem',
  },
  subtitle: {
    textAlign: 'center',
    color: '#555',
    marginBottom: '3rem',
    fontSize: '1.1rem',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem',
  },
  contactCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
    },
  },
  iconContainer: {
    width: '70px',
    height: '70px',
    backgroundColor: '#e8f5e9',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem',
  },
  icon: {
    fontSize: '2rem',
  },
  cardTitle: {
    color: '#2e7d32',
    marginBottom: '1rem',
    fontSize: '1.3rem',
  },
  cardText: {
    color: '#555',
    margin: '0.5rem 0',
    lineHeight: '1.6',
  },
  link: {
    color: '#2e7d32',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: '#1b5e20',
      textDecoration: 'underline',
    },
  },
  hoursContainer: {
    marginTop: '1rem',
    textAlign: 'left',
  },
  hourItem: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.8rem',
    paddingBottom: '0.8rem',
    borderBottom: '1px solid #eee',
  },
  day: {
    color: '#555',
  },
  hours: {
    fontWeight: '500',
    color: '#2e7d32',
  },
  mapContainer: {
    marginTop: '3rem',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
};

export default Contact;