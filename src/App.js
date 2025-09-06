
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FrontendRoutes from './landing_page/FrontendRoutes';


function App() {
  return (
    <Routes>
      <Route path="/*" element={<FrontendRoutes />} />
    </Routes>
  );
}

export default App;