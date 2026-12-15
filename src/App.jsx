import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./ui/AppLayout";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import DetalheProduto from "./pages/DetalheProduto";
import Flores from "./pages/Flores";
import Buques from "./pages/Buques";
import Cestas from "./pages/Cestas";
import Presentes from "./pages/Presentes";
import Datas from "./pages/Datas";
import Contato from "./pages/Contato";
import Carrinho from "./pages/Carrinho";
import Detalhes from "./pages/Detalhes";

const router = createBrowserRouter([
  {
    element: <AppLayout />,

    children: [
      { path: "/", element: <Home /> },
      { path: "/catalogo", element: <Catalogo /> },
      { path: "/flores", element: <Flores /> },
      { path: "/buques", element: <Buques /> },
      { path: "/cestas", element: <Cestas /> },
      { path: "/presentes", element: <Presentes /> },
      { path: "/datas", element: <Datas /> },
      { path: "/contato", element: <Contato /> },
      { path: "/carrinho", element: <Carrinho /> },
      { path: "/detalhes/:tipo/:itemId", element: <Detalhes /> },
      { path: "/detalhe-produto", element: <DetalheProduto /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
