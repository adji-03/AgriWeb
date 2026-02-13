import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// Tableau des images de groupe avec textes personnalisés
const groupPhotos = [
  {
    id: 1,
    src: "/Images/collectif.png",
    alt: "Équipe au complet",
    title: "Notre Équipe Unie",
    description: "Une équipe soudée et passionnée, travaillant ensemble pour une agriculture durable et innovante."
  },
  {
    id: 2,
    src: "/Images/tomate_cueillie.png", 
    alt: "Récolte de qualité",
    title: "Notre Engagement",
    description: "Nous nous engageons à fournir des produits frais et de qualité, cultivés avec soin et respect de l'environnement."
  },
  {
    id: 3,
    src: "/Images/image.png", 
    alt: "Notre Passion",
    title: "Notre Passion",
    description: "La passion de cultiver et de partager les richesses de notre terre avec vous, chaque jour."
  }
];

// Configuration du carrousel
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  pauseOnHover: true,
  arrows: true,
  fade: false
};

function Team() {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <Slider {...settings}>
          {groupPhotos.map((photo) => (
            <div key={photo.id}>
              <div style={styles.slideContainer}>
                <img 
                  src={photo.src} 
                  alt={photo.alt} 
                  style={styles.teamImage}
                />
                <div style={styles.textOverlay}>
                  <h2 style={styles.overlayTitle}>{photo.title}</h2>
                  <p style={styles.overlayDescription}>{photo.description}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

const styles = {
  section: {
    height: '100vh',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    margin: 0,
    padding: 0
  },
  container: {
    width: '100%',
    height: '100vh',
    position: 'relative'
  },
  slideContainer: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    outline: 'none'
  },
  teamImage: {
    width: '100%',
    height: '100vh',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block'
  },
  textOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 2,
    color: 'white',
    textAlign: 'center',
    maxWidth: '800px',
    width: '90%',
    padding: '2rem',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: '10px'
  },
  overlayTitle: {
    fontSize: '2.5rem',
    margin: '0 0 1rem 0',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
  },
  overlayDescription: {
    fontSize: '1.2rem',
    lineHeight: '1.6',
    margin: 0,
    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
  }
};

export default Team;