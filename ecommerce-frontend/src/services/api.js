
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const getCategories = () => api.get("/categories");

export const getProducts = () => api.get("/products");

export const getProductById = (id) =>
    api.get(`/products/${id}`);

export default api;
