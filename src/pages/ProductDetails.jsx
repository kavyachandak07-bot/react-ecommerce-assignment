import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${slug}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, [slug]);

  if (!product) return <h1>Loading...</h1>;

  return (
    <div>
      <img
        src={product.image}
        alt={product.title}
        width="200"
      />

      <h1>{product.title}</h1>
      <p>₹{product.price}</p>
      <p>{product.description}</p>
      <p>Category: {product.category}</p>
    </div>
  );
}

export default ProductDetails;