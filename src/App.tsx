import { useState } from 'react';
import './App.css';
import productsData from './products.json';

interface Review {
  usuario: string;
  texto: string;
  fecha: string;
}

interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  reseñas: Review[];
}

function ProductCard({ product }: { product: Product }) {
  const [addedToCart, setAddedToCart] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
  };

  const toggleReviews = () => {
    setShowReviews(!showReviews);
  };

  return (
    <div className="product-card">
      <img src={product.imagen} alt={product.nombre} className="product-image" />
      <div className="product-info">
        <h2 className="product-name">{product.nombre}</h2>
        <p className="product-description">{product.descripcion}</p>
        <p className="product-price">${product.precio.toFixed(2)}</p>
        
        <div className="buttons">
          <button 
            className="btn-add" 
            onClick={handleAddToCart}
            disabled={addedToCart}
          >
            {addedToCart ? 'Agregado ✅' : 'Agregar al Carrito'}
          </button>
          
          <button 
            className="btn-reviews" 
            onClick={toggleReviews}
          >
            {showReviews ? 'Ocultar Reseñas' : 'Mostrar Reseñas'}
          </button>
        </div>

        {showReviews && (
          <div className="reviews-section">
            {product.reseñas.length > 0 ? (
              product.reseñas.map((review, index) => (
                <div key={index} className="review-item">
                  <p className="review-user">{review.usuario}</p>
                  <p className="review-text">"{review.texto}"</p>
                  <p className="review-date">{review.fecha}</p>
                </div>
              ))
            ) : (
              <p className="no-reviews">No hay reseñas para este producto.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [products] = useState<Product[]>(productsData);

  return (
    <div className="app-container">
      <h1>Catálogo de Productos</h1>
      <div className="catalog">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
