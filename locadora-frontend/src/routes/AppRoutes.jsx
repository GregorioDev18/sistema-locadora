import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PaginaInicio from "../features/inicio/pages/PaginaInicio";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<PaginaInicio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
