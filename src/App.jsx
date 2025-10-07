import { Route, Routes } from "react-router-dom"
import './styles/main.scss';
import Header from "./layout/header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Footer from "./layout/footer";

const App = () => {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<Shop/>} />
      </Routes>
    <Footer/>
    </>
  )
}

export default App