import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, PlusIcon } from '@heroicons/react/24/outline';
import type { Company, NewUserInput } from "my-types";
import { getAllCompanies } from '../api/CompanyAPI';
import { createUser } from "../api/UserAPI";

// Constantes de estilo
const inputClass =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";
const labelClass = "block text-xs font-medium text-gray-600 mb-1";

// Valor inicial del formulario
const emptyForm: NewUserInput ={
    name: "",
    position: "",
    email: "",
    password: "",
    isAdmin: false,
    companyId: 0,
};

// Estado del Componente
const NewUserPage: React.FC = () => {
    const navigate = useNavigate();
    const [companies, setCompanies] = useState<Company[]>([]);
    const [form, setForm] = useState<NewUserInput>(emptyForm);

    useEffect(() => {
        getAllCompanies().then(setCompanies);
    }, []);

    const handleChange = (field: keyof NewUserInput, value: string | number | boolean) => {
        setForm((prev) => ({...prev, [field]: value}));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createUser(form).then(() => navigate("/users"));
    };

    return (
        <div className="p-4">
            <form onSubmit={handleSubmit}>
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                    {/* Header */}
                    <div className="border-b border-blue-200 bg-blue-50 px-4 py-3 flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate("/users")}
                            className="text-blue-700 hover:text-blue-900">
                            <ArrowLeftIcon className="h-4 w-4" />
                        </button>
                        <PlusIcon className="h-4 w-4 text-blue-700" />
                        <p className="text-sm font-semibold text-blue-900">
                            New User
                        </p>
                    </div>
                    {/* Form Body */}
                    <div className="px-6 py-6 space-y-5">
                        {/* Name - full width */}
                        <div>
                            <label className={labelClass}>
                                Name
                            </label>
                            <input
                                type="text"
                                required
                                className={inputClass}
                                placeholder="User name"
                                value={form.name}
                                onChange={(e) => handleChange("name", e.target.value)} />
                        </div>
                        {/* Position - full width */}
                        <div>
                            <label className={labelClass}>
                                Position
                            </label>
                            <input
                                type="text"
                                required
                                className={inputClass}
                                placeholder="User position"
                                value={form.position}
                                onChange={(e) => handleChange("position", e.target.value)} />
                        </div>
                        {/* Two-column grid */}
                        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                            <div>
                                <label className={labelClass}>
                                    Email
                                </label>
                                <input
                                type="text"
                                required
                                className={inputClass}
                                placeholder="User email"
                                value={form.email}
                                onChange={(e) => handleChange("email", e.target.value)} />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    Password
                                </label>
                                <input
                                type="text"
                                required
                                className={inputClass}
                                placeholder="User password"
                                value={form.password}
                                onChange={(e) => handleChange("password", e.target.value)} />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    Company
                                </label>
                                <select
                                    required
                                    className={inputClass}
                                    value={form.companyId || 0}
                                    onChange={(e) => handleChange("companyId", parseInt(e.target.value) || 0)}
                                >
                                    <option value="">
                                        Select a Company
                                    </option>
                                    {companies.map((com) => (
                                        <option key={com.id} value={com.id}>
                                            {com.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>
                                    isAdmin
                                </label>
                                <select
                                    required 
                                    className={inputClass}
                                    value={form.isAdmin.toString()}
                                    onChange={(e) => handleChange("isAdmin",e.target.value === "true")}
                                    >
                                    <option
                                        value="false">
                                        Select an Option
                                    </option>
                                    <option
                                        value="true">
                                        Yes
                                    </option>
                                    <option
                                        value="false">
                                        No
                                    </option>
                                </select>
                            </div>
                        </div>
                    </div>
                    {/* Footer */}
                    <div className="flex justify-end gap-2 border-t border-gray-200 px-6 py-4">
                        <button
                            type="button"
                            onClick={() => navigate("/users")}
                            className="rounded-md border border-gray-300 bg-white px-4 py-2
                            text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none
                            focus:ring-2 focus:ring-gray-300"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-md bg-blue-600 
                            px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700
                            focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        >
                            <PlusIcon className="h-4 w-4" />
                            Save User
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default NewUserPage;


