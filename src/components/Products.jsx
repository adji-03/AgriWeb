const products = [
  { 
    id: 1, 
    name: "Salade", 
    price: 500,
    image: "/Images/Laitue.jpg" 
  },
  { 
    id: 2, 
    name: "Concombre", 
    price: 5000,
    image: "/Images/concombre.jpg" 
  },
  { 
    id: 3, 
    name: "Oignon", 
    price: 1000,
    image: "/Images/oignon.jpg"
  },
    { 
    id: 3, 
    name: "Tomate", 
    price: 500,
    image: "/Images/tomate.jpg"
  },
    { 
    id: 3, 
    name: "Gombo", 
    price: 1000,
    image: "/Images/gombo.jpg"
  },
    { 
    id: 3, 
    name: "Aubergine", 
    price: 1000,
    image: "/Images/aubergine.jpg"
  },
];

function Products() {
  const whatsappNumber = "22654441675";

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Nos produits</h2>

      <div style={styles.container}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <div style={styles.imageContainer}>
              <img 
                src={product.image} 
                alt={product.name}
                style={styles.image}
              />
            </div>
            <div style={styles.content}>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.price}>{product.price} FCFA</p>
              <a
                href={`https://wa.me/${whatsappNumber}?text=Je%20souhaite%20commander%20${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.button}
              >
                🛒 Commander
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "6rem 2rem 4rem",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    marginBottom: "3rem",
    color: "#2e7d32",
    fontSize: "2.5rem",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 1rem",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    '&:hover': {
      transform: "translateY(-5px)",
      boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
    },
  },
  imageContainer: {
    width: "100%",
    height: "200px",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
    '&:hover': {
      transform: "scale(1.1)",
    },
  },
  content: {
    padding: "1.5rem",
    textAlign: "center",
  },
  productName: {
    fontSize: "1.3rem",
    margin: "0.5rem 0",
    color: "#2c3e50",
  },
  price: {
    fontSize: "1.2rem",
    color: "#e74c3c",
    fontWeight: "bold",
    margin: "0.75rem 0",
  },
  button: {
    display: "inline-block",
    backgroundColor: "#2e7d32",
    color: "white",
    padding: "0.7rem 1.5rem",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "500",
    transition: "background-color 0.3s ease",
    marginTop: "0.5rem",
    '&:hover': {
      backgroundColor: "#1b5e20",
    },
  },
};

export default Products;