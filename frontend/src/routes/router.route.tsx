import { Navigate } from 'react-router-dom';

import { BaseLayout, NavBarLayout } from 'src/layouts';
import Login from 'src/pages/Login/Login.page';
import Signup from 'src/pages/Signup/Signup.page';
import Error from 'src/pages/Error/Error.page';
import HomePage from 'src/pages/Home/Home.page';
import PublishRidePage from 'src/pages/PublishRide/PublishRide.page';
import ProfilePage from 'src/pages/Profile/Profile.page';
import UserListPage from 'src/pages/UserList/UserList.Page';

export const routes = (isLoggedIn: boolean) => [
    {
        path: '',
        element: !isLoggedIn ? <BaseLayout /> : <Navigate to="/home" />,
        children: [
            {
                path: '/',
                element: <Navigate to="login" replace />
            },
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'signup',
                element: <Signup />
            },
        ]
    },
    {
        path: '',
        element: isLoggedIn ? <NavBarLayout /> : <Navigate to="/login" />,
        children: [
            {
                path: '/',
                element: <Navigate to="home" replace />
            },
            {
                path: 'home',
                element: <HomePage />
            },
            {
                path: 'publish-ride',
                element: <PublishRidePage />
            },
            {
                path: 'profile',
                element: <ProfilePage />
            },
            {
                path: 'user-list',
                element: <UserListPage />
            }
        ]
    },
    {
        path: '*',
        element: <Error />
    }
];
