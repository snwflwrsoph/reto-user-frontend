import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import UserPage from '../pages/UserPage';
import ErrorPage from '../pages/ErrorPage';
import UserFormPage from '../pages/UserFormPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { path: 'users', element: <UserPage /> },
            { path: 'users/new', element:<UserFormPage />},
            { path: 'users/:id/edit', element: <UserFormPage />},
        ]
    },
]);

export default router;
