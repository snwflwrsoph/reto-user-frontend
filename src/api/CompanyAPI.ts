import api from ".";
import { AxiosError } from "axios";
import type { Company } from "my-types";

// Define la forma de la respuesta del backend
interface ApiResponse<T> {
    payload: T;
}

export const getAllCompanies = async (): Promise<Company[]> => {
    try{
        const res =  await api.get<ApiResponse<Company[]>> ("/companies");
        console.log(res.data.payload)
        return res.data.payload;
    } catch (error) {
        const err = error as AxiosError;

        console.error("Error fetching companies: ", err.message);

        // Puedes lanzar el error para manejarlo en UI
        throw err;
    }
};