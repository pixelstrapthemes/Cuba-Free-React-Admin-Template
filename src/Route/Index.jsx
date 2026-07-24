import React, { Suspense, useState } from 'react';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import PrivateRoutes from './PrivateRoutes';
import Loader from '../Layouts/Loader';
import LayoutRoutes from './LayoutRoutes';
import SignIn from '../Auth';

const Routers = () => {
  const login = useState(JSON.parse(localStorage.getItem('login')));

   return (
     <BrowserRouter basename='/cuba-free-version'>
       <Suspense fallback={<Loader/>}>
         <Routes>
           <Route path='/' element={<PrivateRoutes />}>
             {login ? (
               <>
                 <Route exact path={`${process.env.PUBLIC_URL}`} element={<Navigate to={`${process.env.PUBLIC_URL}/dashboard/default`} />} />
                 <Route exact path='/' element={<Navigate to={`${process.env.PUBLIC_URL}/dashboard/default`} />} />
               </>
             ) : (
               ''
             )}
             <Route path='/*' element={<LayoutRoutes/>} />
           </Route>
           <Route exact path={`${process.env.PUBLIC_URL}/login`} element={<SignIn/>} />
         </Routes>
       </Suspense>
     </BrowserRouter>
   );
}
export default Routers;

