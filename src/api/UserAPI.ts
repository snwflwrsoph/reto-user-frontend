import api from ".";
import { AxiosError } from "axios";
import type { NewUserInput, User } from "my-types";

// Define la forma de la respuesta del backend
interface ApiResponse<T> {
    payload: T;
}

export const getAllUsers = async (): Promise<User[]> => {
    try{
        const res =  await api.get<ApiResponse<User[]>> ("/users");
        console.log(res.data.payload)
        return res.data.payload;
    } catch (error) {
        const err = error as AxiosError;

        console.error("Error fetching users: ", err.message);

        // Puedes lanzar el error para manejarlo en UI
        throw err;
    }
};

export const createUser = async (data:NewUserInput): Promise<User> => {
    try{
        const res = await api.post<ApiResponse<User>>("/users", data);

        return res.data.payload;
    } catch (error) {
        const err = error as AxiosError;

        console.error("Error creating user: ", err.message);

        throw err;
    }
};

export const updateUser = async(id: number, data: NewUserInput): Promise<User> => {
    try{
        const res = await api.patch<ApiResponse<User>>(`/users/${id}`, data);
        return res.data.payload;
    } catch (error) {
        const err = error as AxiosError;
        console.error("Error updating user: ", err.message);

        throw err;
    }
};

export const deleteUser = async (id:number): Promise<void> => {
    try{
        await api.delete(`/users/${id}`);
    } catch (error){
        const err = error as AxiosError;
        console.error("Error deleting user: ", err.message);
        throw err;
    }
};

