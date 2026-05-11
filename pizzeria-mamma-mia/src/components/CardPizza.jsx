import { Link } from 'react-router-dom';

const CardPizza = ({ id, name, price, ingredients, img }) => {
  const fallbackImage =
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="card pizza-card">
      <img
        src={img}
        className="card-img-top pizza-img"
        alt={`Pizza ${name}`}
        onError={(e) => {
          e.currentTarget.src = fallbackImage;
        }}
      />

      <div className="card-body">
        <h5 className="card-title">Pizza {name}</h5>
      </div>

      <div className="card-body text-center border-top border-bottom">
        <p className="mb-2 text-muted">Ingredientes:</p>

        <ul className="list-unstyled mb-0">
          {ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="card-body text-center border-bottom">
        <h5 className="mb-0">Precio: ${price.toLocaleString('es-CL')}</h5>
      </div>

      <div className="card-body d-flex justify-content-around">
        <Link className="btn btn-outline-secondary btn-sm" to={`/pizza/${id}`}>
          Ver más 👀
        </Link>

        <button className="btn btn-dark btn-sm">
          Añadir 🛒
        </button>
      </div>
    </div>
  );
};

export default CardPizza;