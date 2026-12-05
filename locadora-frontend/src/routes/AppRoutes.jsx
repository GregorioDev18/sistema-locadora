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
import PaginaClassificacoes from "../features/classificacao/PaginaClassificacoes";
import PaginaTipos from "../features/classificacao/tipos/PaginaTipos";
import AdicionarTipo from "../features/classificacao/tipos/AdicionarTipo";
import AlterarTipo from "../features/classificacao/tipos/AlterarTipo";
import ExcluirTipo from "../features/classificacao/tipos/ExcluirTipo";
import PaginaClassificacoesEtarias from "../features/classificacao/etarias/PaginaClassificacoesEtarias";
import AdicionarClassificacaoEtaria from "../features/classificacao/etarias/AdicionarClassificacaoEtaria";
import AlterarClassificacaoEtaria from "../features/classificacao/etarias/AlterarClassificacaoEtaria";
import ExcluirClassificacaoEtaria from "../features/classificacao/etarias/ExcluirClassificacaoEtaria";
import PaginaClassificacoesInternas from "../features/classificacao/internas/PaginaClassificacoesInternas";
import AdicionarClassificacaoInterna from "../features/classificacao/internas/AdicionarClassificacaoInterna";
import AlterarClassificacaoInterna from "../features/classificacao/internas/AlterarClassificacaoInterna";
import ExcluirClassificacaoInterna from "../features/classificacao/internas/ExcluirClassificacaoInterna";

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
          <Route path="/classificacoes" element={<PaginaClassificacoes />} />
          <Route path="/tipos" element={<PaginaTipos />} />
          <Route path="/adicionar-tipo" element={<AdicionarTipo />} />
          <Route path="/alterar-tipo/:id" element={<AlterarTipo />} />
          <Route path="/excluir-tipo/:id" element={<ExcluirTipo />} />
          <Route path="/classificacoes-etarias" element={<PaginaClassificacoesEtarias />} />
          <Route path="/adicionar-classificacao-etaria" element={<AdicionarClassificacaoEtaria />} />
          <Route path="/alterar-classificacao-etaria/:id" element={<AlterarClassificacaoEtaria />} />
          <Route path="/excluir-classificacao-etaria/:id" element={<ExcluirClassificacaoEtaria />} />
          <Route path="/classificacoes-internas" element={<PaginaClassificacoesInternas />} />
          <Route path="/adicionar-classificacao-interna" element={<AdicionarClassificacaoInterna />} />
          <Route path="/alterar-classificacao-interna/:id" element={<AlterarClassificacaoInterna />} />
          <Route path="/excluir-classificacao-interna/:id" element={<ExcluirClassificacaoInterna />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
