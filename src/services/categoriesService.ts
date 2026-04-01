import Axios from "../api/Axios";

// Get all categories
export const getCategories = () => Axios.get("/categories");

// Get single category by id
export const getCategory = (id: number) =>
  Axios.get(`/categories/${id}`);

// Create category
export const createCategory = (data: any) =>
  Axios.post("/categories", data);

// Update category by id
export const updateCategory = (id: number, data: any) =>
  Axios.put(`/categories/${id}`, data);

// Delete category by id
export const deleteCategory = (id: number) =>
  Axios.delete(`/categories/${id}`);