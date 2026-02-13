import React from 'react';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.socialLinks}>
        <a 
          href="https://www.facebook.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={styles.link}
          aria-label="Facebook"
        >
          <FaFacebook style={styles.facebookIcon} />
        </a>
        <a 
          href="https://www.instagram.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={styles.link}
          aria-label="Instagram"
        >
          <FaInstagram style={styles.instagramIcon} />
        </a>
        <a 
          href="https://www.tiktok.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={styles.link}
          aria-label="TikTok"
        >
          <FaTiktok style={styles.tiktokIcon} />
        </a>
      </div>
      <p style={styles.copyright}>© 2026 Coopérative Agricole — Tous droits réservés</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#2e7d32",  // Vert foncé
    color: "white",
    padding: "2rem 1rem",
    textAlign: "center",
    marginTop: "2rem",
    boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.1)",
  },
  socialLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
    marginBottom: "1rem",
  },
  link: {
    color: "white",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    transition: "all 0.3s ease",
    ':hover': {
      transform: "translateY(-3px)",
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
    }
  },
  facebookIcon: {
    color: "#1877F2",  // Bleu Facebook
    fontSize: "1.8rem",
  },
  instagramIcon: {
    background: "linear-gradient(45deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D, #F56040, #F77737, #FCAF45, #FFDC80)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontSize: "1.8rem",
  },
  tiktokIcon: {
    color: "#000000",  // Noir pour TikTok
    fontSize: "1.8rem",
  },
  copyright: {
    margin: "1rem 0 0",
    fontSize: "0.9rem",
    opacity: 0.9,
    fontWeight: 400,
  }
};

export default Footer;