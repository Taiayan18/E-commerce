import { Link } from "react-router-dom";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  if (!product) return null;

  const id = product._id || product.id;
  const off = product.oldPrice && product.price
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  const fallbackImage = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-soft border border-slate-200 dark:border-slate-800 overflow-hidden group hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-900 transition-all duration-300 flex flex-col h-full relative transform hover:-translate-y-1">
      <Link
        to={`/products/${id}`}
        className="block relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800"
      >
        <img
          src={product.image || fallbackImage}
          alt={product.name || "Product"}
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 p-3"
          onError={(e) => { e.target.src = fallbackImage; }}
        />

        {/* Overlay effect on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-white/90 text-slate-900 px-4 py-2 rounded-full font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 backdrop-blur-sm shadow-lg">
            <Eye className="w-4 h-4" /> View Info
          </div>
        </div>

        {product.tag && (
          <span className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full shadow-md font-medium tracking-wide">
            {product.tag}
          </span>
        )}

        {off > 0 && (
          <span className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full shadow-md font-bold tracking-wide">
            {off}% OFF
          </span>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between gap-3 mb-2">
          <p className="text-xs font-semibold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-md">
            {product.category || "General"}
          </p>

          <p className="flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            {product.rating || "4.5"}
          </p>
        </div>

        <Link to={`/products/${id}`}>
          <h3 className="font-bold text-lg leading-tight mt-1 line-clamp-2 hover:text-blue-600 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 flex-grow">
          {product.description || "No description available for this product."}
        </p>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-xl font-black text-slate-900 dark:text-white">
              ₹{product.price}
            </span>
            
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20 active:scale-95 group/btn"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5 transition-transform duration-300 group-hover/btn:scale-110" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;