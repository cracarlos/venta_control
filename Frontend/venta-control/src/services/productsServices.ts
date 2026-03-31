import api from "@/api/Api";
import type { Product, ProductRegister } from "@/types/product";

export const getProducts = async (): Promise<Product[]> => {
    try {
        const { data } = await api.get<Product[]>('products/');
        return data;

    } catch (error: any) {
        if (error.response) {
            throw error.response.data;
        }
        throw new Error("Error de red o servidor no disponible");
    }
};

export const getProductId = async (id: number): Promise<Product> => {
    try {
        const { data } = await api.get<Product>(`products/${id}/`);
        return data;

    } catch (error: any) {
        if (error.response) {
            throw error.response.data;
        }
        throw new Error("Error de red o servidor no disponible");
    }
};

export const postProducts = async (productData: ProductRegister): Promise<any> => {
    try {
        const resp = await api.post('products/', productData);
        return resp;

    } catch (error: any) {
        if (error.response) {
            return error.response;
        }
        throw new Error("Error de red o servidor no disponible");
    }
};

export const putProducts = async (productData: ProductRegister): Promise<any> => {
    try {
        const resp = await api.put(`products/${productData.id}/`, productData);
        return resp;

    } catch (error: any) {
        if (error.response) {
            return error.response;
        }
        throw new Error("Error de red o servidor no disponible");
    }
};

export const deleteProduct = async (id: number): Promise<any> => {
    try {
        const resp = await api.delete(`products/${id}/`);
        return resp;

    } catch (error: any) {
        if (error.response) {
            return error.response;
        }
        throw new Error("Error de red o servidor no disponible");
    }
};
