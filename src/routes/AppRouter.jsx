import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProductosPage from "../features/producto/pages/ProductosPage";
import ProductoDetallePage from "../features/producto/pages/ProductoDetallePage";
import UsuariosPage from "../features/usuarios/pages/UsuariosPage";
import UsuarioDetallePage from "../features/usuarios/pages/UsuarioDetallePage";

export default function AppRouter() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<ProductosPage />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/producto/:id" element={<ProductoDetallePage />} />
        <Route path="/usuarios" element={<UsuariosPage />} />
        <Route path="/usuario/:id" element={<UsuarioDetallePage />} />
      </Routes>
    </MainLayout>
  );
}
