import product from '../product';
import './Price.css'

function Price() {
  return (
    <p className="product-price">${product.price}</p>
  );
}

export default Price;
