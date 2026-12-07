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
import PaginaMidias from "../features/midia/midias/PaginaMidias";
import AdicionarMidia from "../features/midia/midias/AdicionarMidia";
import AlterarMidia from "../features/midia/midias/AlterarMidia";
import ExcluirMidia from "../features/midia/midias/ExcluirMidia";
import DetalhesMidia from "../features/midia/midias/DetalhesMidia";
import AdicionarExemplar from "../features/midia/exemplares/AdicionarExemplar";
import AlterarExemplar from "../features/midia/exemplares/AlterarExemplar";
import ExcluirExemplar from "../features/midia/exemplares/ExcluirExemplar";
import PaginaClientes from "../features/clientes/PaginaClientes";
import AdicionarCliente from "../features/clientes/AdicionarCliente";
import AlterarCliente from "../features/clientes/AlterarCliente";
import ExcluirCliente from "../features/clientes/ExcluirCliente";
import DetalhesCliente from "../features/clientes/DetalhesCliente";
import PaginaEstados from "../features/clientes/estados/PaginaEstados";
import AdicionarEstado from "../features/clientes/estados/AdicionarEstado";
import AlterarEstado from "../features/clientes/estados/AlterarEstado";
import ExcluirEstado from "../features/clientes/estados/ExcluirEstado";
import PaginaCidades from "../features/clientes/cidades/PaginaCidades";
import AdicionarCidade from "../features/clientes/cidades/AdicionarCidade";
import AlterarCidade from "../features/clientes/cidades/AlterarCidade";
import ExcluirCidade from "../features/clientes/cidades/ExcluirCidade";
import PaginaLocacoes from "../features/locacao/PaginaLocacoes";
import NovaLocacao from "../features/locacao/NovaLocacao";
import DetalhesLocacao from "../features/locacao/DetalhesLocacao";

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
          <Route path="/midias" element={<PaginaMidias />} />
          <Route path="/adicionar-midia" element={<AdicionarMidia />} />
          <Route path="/alterar-midia/:id" element={<AlterarMidia />} />
          <Route path="/excluir-midia/:id" element={<ExcluirMidia />} />
          <Route path="/detalhes-midia/:id" element={<DetalhesMidia />} />
          <Route path="/adicionar-exemplar/:midiaId" element={<AdicionarExemplar />} />
          <Route path="/alterar-exemplar/:midiaId/:codigo" element={<AlterarExemplar />} />
          <Route path="/excluir-exemplar/:midiaId/:codigo" element={<ExcluirExemplar />} />
          <Route path="/clientes" element={<PaginaClientes />} />
          <Route path="/adicionar-cliente" element={<AdicionarCliente />} />
          <Route path="/alterar-cliente/:id" element={<AlterarCliente />} />
          <Route path="/excluir-cliente/:id" element={<ExcluirCliente />} />
          <Route path="/detalhes-cliente/:id" element={<DetalhesCliente />} />
          <Route path="/estados" element={<PaginaEstados />} />
          <Route path="/adicionar-estado" element={<AdicionarEstado />} />
          <Route path="/alterar-estado/:id" element={<AlterarEstado />} />
          <Route path="/excluir-estado/:id" element={<ExcluirEstado />} />
          <Route path="/cidades" element={<PaginaCidades />} />
          <Route path="/adicionar-cidade" element={<AdicionarCidade />} />
          <Route path="/alterar-cidade/:id" element={<AlterarCidade />} />
          <Route path="/excluir-cidade/:id" element={<ExcluirCidade />} />
          <Route path="/locacoes" element={<PaginaLocacoes />} />
          <Route path="/nova-locacao" element={<NovaLocacao />} />
          <Route path="/detalhes-locacao/:id" element={<DetalhesLocacao />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;