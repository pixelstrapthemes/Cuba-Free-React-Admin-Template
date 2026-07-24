import React from 'react';
import LayoutApp from '../Layouts/Layout';
import { Routes, Route } from 'react-router-dom';
import { routes } from './Routes';
import { authRoutes } from './AuthRoutes';

const LayoutRoutes = () => {
  return (
    <>
      <Routes>
        {routes.map(({ path, element }, i) => (
          <Route element={<LayoutApp />} key={i}>
            <Route path={path} element={element} />
          </Route>
        ))}
        {authRoutes.map(({ path, element }, i) => (
          <Route key={i} path={path} element={element} />
        ))}
      </Routes>
    </>
  );
};
export default LayoutRoutes;
