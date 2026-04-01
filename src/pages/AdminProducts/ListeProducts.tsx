import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/ProductService";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  category_id: number;
}

export default function ListeProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = () => {
    getProducts().then(res => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const remove = (id: number) => {
    if (!confirm("Are you sure?")) return;

    deleteProduct(id).then(() => {
      setProducts(products.filter(p => p.id !== id));
    });
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Liste Products
        </h2>

        <Link to="/admin/products/create">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            + Add Product
          </button>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

          <thead className="bg-gray-100">
            <tr className="text-left">
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Price</th>
              <th className="p-3 border-b">Category ID</th>
              <th className="p-3 border-b text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(p => (
              <tr key={p.id} className="hover:bg-gray-50 transition">
                <td className="p-3 border-b font-medium">{p.name}</td>
                <td className="p-3 border-b">{p.price}</td>
                <td className="p-3 border-b text-gray-600">{p.category_id}</td>

                <td className="p-3 border-b flex gap-2 justify-center">
                  <Link to={`/admin/products/edit/${p.id}`}>
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition">
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => remove(p.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}