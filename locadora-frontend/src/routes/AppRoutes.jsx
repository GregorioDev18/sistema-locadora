import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PaginaInicio from "../features/inicio/PaginaInicio";
import PaginaGeneros from "../features/catalogo/PaginaGeneros";
import PaginaCatalogo from "../features/catalogo/PaginaCatalogo";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/catalogo" element={<PaginaCatalogo />} />
          <Route path="/generos" element={<PaginaGeneros />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
