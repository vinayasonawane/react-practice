import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  // use useParams() to get the product ID from the URL
  // - useParams() → Reads that product ID.
  // useParams() returns URL parameters as strings, not numbers.

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Product Details</h1>
      <p>Product ID: {id}</p>
    </div>
  );
};

export default ProductDetails;
