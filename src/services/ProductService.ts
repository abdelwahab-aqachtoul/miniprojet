import Axios from "../api/Axios";

export const getProducts = () => Axios.get('/products');

export const getProduct = (id: number) =>
  Axios.get(`/products/${id}`);

export const createProduct = (data: any) =>
  Axios.post("/products", data);

export const updateProduct = (id: number, data: any) =>
  Axios.put(`/products/${id}`, data);

export const deleteProduct = (id: number) =>
  Axios.delete(`/products/${id}`);