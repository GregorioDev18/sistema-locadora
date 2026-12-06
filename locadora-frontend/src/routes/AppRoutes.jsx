import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PaginaInicio from "../features/inicio/PaginaInicio";
import PaginaGeneros from "../features/catalogo/generos/PaginaGeneros";
import PaginaCatalogo from "../features/catalogo/PaginaCatalogo";
import PaginaAtores from "../features/catalogo/atores/PaginaAtores";
import AdicionarGenero from "../features/catalogo/generos/AdicionarGenero";
import AlterarGenero from "../features/catalogo/generos/AlterarGenero";
import ExcluirGenero from "../features/catalogo/generos/ExcluirGenero";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/catalogo" element={<PaginaCatalogo />} />
          <Route path="/generos" element={<PaginaGeneros />} />
          <Route path="/adicionar-genero" element={<AdicionarGenero />} />
          <Route path="/alterar-genero/:id" element={<AlterarGenero />} />
          <Route path="/excluir-genero/:id" element={<ExcluirGenero />} />
          <Route path="/atores" element={<PaginaAtores />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
