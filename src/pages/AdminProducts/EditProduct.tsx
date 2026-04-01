// import { useEffect, useState } from "react";
// import { getProduct, updateProduct } from "../../services/ProductService";
// import { useNavigate, useParams } from "react-router-dom";
// import { getCategories } from "../../services/categoriesService";

// export default function EditProduct() {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [categories, setCategories] = useState<any[]>([]);
//   const [category_id, setCategoryId] = useState("");
//   const [loading, setLoading] = useState(true);
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();

//   // Fetch product and categories
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);

//         const resProduct = await getProduct(Number(id));
//         setName(resProduct.data.name);
//         setPrice(resProduct.data.price);
//         setCategoryId(resProduct.data.category_id);

//         const resCategories = await getCategories();
//         setCategories(resCategories.data);
//       } catch (error) {
//         console.error(error);
//         alert("Failed to load product or categories");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) fetchData();
//   }, [id]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     updateProduct(Number(id), {
//       name,
//       price: Number(price),
//       category_id: Number(category_id),
//     })
//       .then(() => {
//         alert("Product updated!");
//         navigate("/admin/products");
//       })
//       .catch(err => {
//         console.error(err);
//         alert("Error updating product");
//       });
//   };

//   if (loading) return <p>Loading product...</p>;

//   return (
//     <div>
//       <h2>Edit Product</h2>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name:</label>
//           <input
//             type="text"
//             placeholder="Name"
//             value={name}
//             onChange={e => setName(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label>Price:</label>
//           <input
//             type="number"
//             placeholder="Price"
//             value={price}
//             onChange={e => setPrice(e.target.value)}
//             required
//           />
//         </div>

//        <div>
//      <label htmlFor="category">Category:</label>
//          <select
//               id="category"
//            value={category_id}
//            onChange={e => setCategoryId(e.target.value)}
//              required
//   >
//     <option value="">Select Category</option>
//     {categories.map(c => (
//       <option key={c.id} value={c.id}>
//         {c.name}
//       </option>
//     ))}
//   </select>
// </div>

//         <button type="submit">Update</button>
//       </form>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { getProduct, updateProduct } from "../../services/ProductService";
import { useNavigate, useParams } from "react-router-dom";
import { getCategories } from "../../services/categoriesService";

export default function EditProduct() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [categories, setCategories] = useState<any[]>([]);
  const [category_id, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Fetch product and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const resProduct = await getProduct(Number(id));
        setName(resProduct.data.name);
        setPrice(resProduct.data.price);
        setDescription(resProduct.data.description);
        setQuantity(resProduct.data.quantity);
        setCategoryId(resProduct.data.category_id);
        // no need to set image preview, optional

        const resCategories = await getCategories();
        setCategories(resCategories.data);
      } catch (error) {
        console.error(error);
        alert("Failed to load product or categories");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price.toString());
      formData.append("quantity", quantity.toString());
      formData.append("category_id", category_id.toString());
      if (imageFile) formData.append("image", imageFile);
      formData.append("_method", "PUT"); // Laravel needs this for PUT with FormData

      await updateProduct(Number(id), formData, true); // third param = isFormData
      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error(error);
      alert("Failed to update product. Check console for details.");
    }
  };

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-600 text-lg">
        Loading product...
      </p>
    );

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        Edit Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Name</label>
          <input
            type="text"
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
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Price</label>
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={e => setPrice(e.target.value)}
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Quantity</label>
          <input
            type="number"
            placeholder="Quantity"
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
            onChange={e => e.target.files && setImageFile(e.target.files[0])}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}