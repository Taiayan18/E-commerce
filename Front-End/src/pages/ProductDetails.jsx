import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { getalldata } from "../data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getalldata();
        let productsList = [];
        if (data && data.data) {
          productsList = data.data;
        } else if (Array.isArray(data)) {
          productsList = data;
        }
        
        // Find product by id or _id
        const found = productsList.find((p) => p._id === id || String(p.id) === String(id));
        setProduct(found);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">Product not found</div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <Link
        to="/products"
        className="inline-flex gap-2 items-center mb-6 text-blue-600 font-bold"
      >
        <ArrowLeft /> Back
      </Link>
      <div className="grid lg:grid-cols-2 gap-10 bg-white dark:bg-slate-900 rounded-[2rem] p-5 md:p-8 border border-slate-200 dark:border-slate-800 shadow-soft">
        <img
          src={product.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900"}
          alt={product.name}
          className="w-full h-[360px] md:h-[520px] object-contain p-3 rounded-[2rem]"
        />
        <div className="flex flex-col justify-center">
          <p className="text-blue-600 font-bold">{product.category}</p>
          <h1 className="text-3xl md:text-5xl font-black mt-3">
            {product.name}
          </h1>
          <p className="flex items-center gap-2 mt-4">
            <Star className="fill-yellow-400 text-yellow-400" />{" "}
            {product.rating || "4.5"} Rating • {product.stock} in stock
          </p>
          <p className="text-slate-600 dark:text-slate-300 mt-6 text-lg">
            {product.desc}
          </p>
          <div className="mt-7">
            <span className="text-4xl font-black">₹{product.price}</span>
            {product.oldPrice && (
              <span className="text-xl text-slate-400 line-through ml-3">
                ₹{product.oldPrice}
              </span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="mt-8 px-6 py-4 rounded-2xl bg-blue-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-blue-700"
          >
            <ShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};
export default ProductDetails;
