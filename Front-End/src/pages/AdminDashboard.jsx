import { useEffect, useState } from "react";
import { Package, ShoppingBag, Users, Wallet } from "lucide-react";
import { getalldata } from "../data/products";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getalldata();
        if (data && data.data) {
          setProducts(data.data);
        } else if (Array.isArray(data)) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Failed to fetch products", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-black">Admin Dashboard</h1>
      <p className="text-slate-500 mt-2 mb-8">Simple frontend dashboard UI.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          [Package, "Products", products.length],
          [ShoppingBag, "Orders", 18],
          [Users, "Users", 120],
          [Wallet, "Revenue", "₹82k"],
        ].map(([Icon, label, value]) => (
          <div
            key={label}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-soft"
          >
            <Icon className="text-blue-600" />
            <p className="text-slate-500 mt-4">{label}</p>
            <h2 className="text-3xl font-black">{value}</h2>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-5 font-bold text-xl">Recent Products</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 20).map((p) => (
                <tr
                  key={p._id || p.id}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <td className="p-4 font-semibold">{p.name}</td>
                  <td className="p-4">{p.category}</td>
                  <td className="p-4">₹{p.price}</td>
                  <td className="p-4">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
export default AdminDashboard;
