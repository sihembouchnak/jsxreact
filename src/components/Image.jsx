import product from '../product';
import './Image.css'

function Image() {
  return (
    <img src={product.image} alt={product.name} className="product-image" />
  );
}

export default Image;
