import { useState } from 'react';
import { pizzaCart } from '../data/pizzas';

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increasePizza = (id) => {
    const updatedCart = cart.map((pizza) =>
      pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
    );

    setCart(updatedCart);
  };

  const decreasePizza = (id) => {
    const updatedCart = cart
      .map((pizza) =>
        pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
      )
      .filter((pizza) => pizza.count > 0);

    setCart(updatedCart);
  };

  const total = cart.reduce((acc, pizza) => {
    return acc + pizza.price * pizza.count;
  }, 0);

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-7">
          <h4 className="mb-4">Detalles del pedido:</h4>

          {cart.map((pizza) => (
            <div
              key={pizza.id}
              className="d-flex align-items-center justify-content-between border-bottom py-3"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={pizza.img}
                  alt={pizza.name}
                  className="cart-img"
                />

                <strong>{pizza.name}</strong>
              </div>

              <div className="d-flex align-items-center gap-3">
                <strong>${pizza.price.toLocaleString('es-CL')}</strong>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => decreasePizza(pizza.id)}
                >
                  -
                </button>

                <span>{pizza.count}</span>

                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => increasePizza(pizza.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <h3 className="mt-4">
            Total: ${total.toLocaleString('es-CL')}
          </h3>

          <button className="btn btn-dark mt-3">
            Pagar
          </button>
        </div>
      </div>
    </section>
  );
};

export default Cart;