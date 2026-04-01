import { useEffect, useState } from "react";
import { getCategories, deleteCategory } from "../../services/categoriesService";
import { Link } from "react-router-dom";

interface Category {
  id: number;
  name: string;
  description: string;
}

export default function ListeCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const res = await getCategories();
      setCategories(res.data);
    } catch (error) {
      console.error("Error loading categories:", error);
      alert("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const remove = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await deleteCategory(id);
      setCategories(prev => prev.filter(c => c.id !== id));
      alert("Category deleted successfully!");
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category");
    }
  };

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-600 text-lg">
        Loading categories...
      </p>
    );

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Liste Categories
        </h2>

        <Link to="/admin/categories/create">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            + Add Category
          </button>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr className="text-left">
              <th className="p-3 border-b">ID</th>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Description</th>
              <th className="p-3 border-b text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map(c => (
              <tr key={c.id} className="hover:bg-gray-50 transition">
                <td className="p-3 border-b">{c.id}</td>
                <td className="p-3 border-b font-medium">{c.name}</td>
                <td className="p-3 border-b text-gray-600">{c.description}</td>
                <td className="p-3 border-b flex gap-2 justify-center">
                  <Link to={`/admin/categories/edit/${c.id}`}>
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition">
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => remove(c.id)}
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