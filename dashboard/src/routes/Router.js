import React, { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import Loadable from '../layouts/full/shared/loadable/Loadable';


/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));

/* ****Pages***** */
// const Dashboard = Loadable(lazy(() => import('../views/dashboard/Dashboard')))
// const SamplePage = Loadable(lazy(() => import('../views/sample-page/SamplePage')))
// const Icons = Loadable(lazy(() => import('../views/icons/Icons')))
// const TypographyPage = Loadable(lazy(() => import('../views/utilities/TypographyPage')))
// const Shadow = Loadable(lazy(() => import('../views/utilities/Shadow')))


const Error = Loadable(lazy(() => import('../views/authentication/Error')));
const Register = Loadable(lazy(() => import('../views/authentication/Register')));
const Login = Loadable(lazy(() => import('../views/authentication/Login')));

//Tapans

const ImagesScree = Loadable(lazy(() => import('src/Screens/ScreenImages/Images')));
const Blog = Loadable(lazy(() => import('src/Screens/ScreenBlogs/Blogs')));
const Testomonial = Loadable(lazy(() => import('src/Screens/ScreenTestomonial/Testomonial')));
const GetMails = Loadable(lazy(() => import('src/Screens/Mails/Mails')));
const Dashboard = Loadable(lazy(() => import('src/views/dashboard/Dashboard')));
const Service = Loadable(lazy(() => import('src/Screens/serviceDetails/ServicePage')));
const OtherServicePage = Loadable(lazy(() => import('src/Screens/OtherService/OtherService')));
const Album = Loadable(lazy(() => import('src/Screens/Album/AlbumScreen')));



const Router = [
  {
    path: '/',
    element: <FullLayout />,
    children: [
      { path: '/', element: <Navigate to="/auth/login" /> },
      { path: '/dashboard', exact: true, element: <Dashboard /> },
      // { path: '/sample-page', exact: true, element: <SamplePage /> },
      // { path: '/icons', exact: true, element: <Icons /> },
      // { path: '/ui/typography', exact: true, element: <TypographyPage /> },
      // { path: '/ui/shadow', exact: true, element: <Shadow /> },
      // { path: '*', element: <Navigate to="/auth/404" /> },

      { path: '/images', exact: true, element: <ImagesScree /> },
      { path: '/blogs', exact: true, element: <Blog /> },
      { path: '/testomonials', exact: true, element: <Testomonial /> },
      { path: '/mails', exact: true, element: <GetMails /> },
      { path: '/service', exact: true, element: <Service /> },
      { path: '/other-service', exact: true, element: <OtherServicePage /> },
      { path: '/album', exact: true, element: <Album /> },


    ],
  },
  {
    path: '/auth',
    element: <BlankLayout />,
    children: [
      { path: '404', element: <Error /> },
      { path: '/auth/register', element: <Register /> },
      { path: '/auth/login', element: <Login /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
];

export default Router;
