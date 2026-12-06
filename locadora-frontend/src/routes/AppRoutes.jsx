import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PaginaInicio from "../features/inicio/PaginaInicio";
import PaginaCatalogo from "../features/catalogo/PaginaCatalogo";
import PaginaGeneros from "../features/catalogo/generos/PaginaGeneros";
import AdicionarGenero from "../features/catalogo/generos/AdicionarGenero";
import AlterarGenero from "../features/catalogo/generos/AlterarGenero";
import ExcluirGenero from "../features/catalogo/generos/ExcluirGenero";
import PaginaAtores from "../features/catalogo/atores/PaginaAtores";
import AdicionarAtor from "../features/catalogo/atores/AdicionarAtor";
import AlterarAtor from "../features/catalogo/atores/AlterarAtor";
import ExcluirAtor from "../features/catalogo/atores/ExcluirAtor";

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
          <Route path="/adicionar-ator" element={<AdicionarAtor />} />
          <Route path="/alterar-ator/:id" element={<AlterarAtor />} />
          <Route path="/excluir-ator/:id" element={<ExcluirAtor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
