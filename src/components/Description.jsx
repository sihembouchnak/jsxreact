import product from '../product';
import './Description.css'

function Description() {
  return (
    <p className="product-description">{product.description}</p>
  );
}

export default Description;
