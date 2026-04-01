// import { useEffect, useState } from "react";
// import { createProduct } from "../../services/ProductService";
// import { useNavigate } from "react-router-dom";
// import { getCategories } from "../../services/categoriesService";

// export default function CreateProduct() {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [categories, setCategories] = useState<any[]>([]);
//   const [category_id, setCategoryId] = useState("");
//   const navigate = useNavigate();

//   // Fetch categories on component mount
//   useEffect(() => {
//     getCategories()
//       .then(res => setCategories(res.data))
//       .catch(err => {
//         console.error("Error loading categories:", err);
//         alert("Failed to load categories");
//       });
//   }, []);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!category_id) {
//       alert("Please select a category");
//       return;
//     }

//     createProduct({
//       name,
//       quantity,
//       price: Number(price),
//       category_id: Number(category_id),
//     })
//       .then(() => {
//         alert("Product created!");
//         navigate("/admin/products");
//       })
//       .catch(err => {
//         console.error(err);
//         alert("Error creating product");
//       });
//   };

//   return (
//     <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
//         Create Product
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div className="flex flex-col">
//           <label className="mb-1 font-medium text-gray-700">Name</label>
//           <input
//             placeholder="Name"
//             value={name}
//             onChange={e => setName(e.target.value)}
//             required
//             className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div className="flex flex-col">
//           <label className="mb-1 font-medium text-gray-700">Price</label>
//           <input
//             placeholder="Price"
//             type="number"
//             value={price}
//             onChange={e => setPrice(e.target.value)}
//             required
//             className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div className="flex flex-col">
//           <label className="mb-1 font-medium text-gray-700">Quantity</label>
//           <input
//             placeholder="quantity"
//             type="number"
//             value={quantity}
//             onChange={e => setQuantity(e.target.value)}
//             required
//             className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div className="flex flex-col">
//           <label htmlFor="category" className="mb-1 font-medium text-gray-700">
//             Category
//           </label>

//           <select
//             id="category"
//             value={category_id}
//             onChange={e => setCategoryId(e.target.value)}
//             required
//             className="border border-gray-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="">Select Category</option>

//             {categories.map(c => (
//               <option key={c.id} value={c.id}>
//                 {c.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
//         >
//           Save
//         </button>
//       </form>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { createProduct } from "../../services/ProductService";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../../services/categoriesService";

export default function CreateProduct() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [category_id, setCategoryId] = useState("");
  const navigate = useNavigate();

  // Fetch categories
  useEffect(() => {
    getCategories()
      .then(res => setCategories(res.data))
      .catch(err => {
        console.error("Error loading categories:", err);
        alert("Failed to load categories");
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!category_id) {
      alert("Please select a category");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("quantity", quantity);
    formData.append("category_id", category_id);
    if (image) {
      formData.append("image", image);
    }

    try {
      await createProduct(formData);
      alert("Product created successfully!");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert("Error creating product");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        Create Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Name</label>
          <input
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Description</label>
          <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Price</label>
          <input
            placeholder="Price"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Quantity</label>
          <input
            placeholder="Quantity"
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Category</label>
          <select
            value={category_id}
            onChange={e => setCategoryId(e.target.value)}
            required
            className="border border-gray-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Category</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setImage(e.target.files ? e.target.files[0] : null)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Save
        </button>
      </form>
    </div>
  );
}