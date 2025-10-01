//Dependencias
import { Outlet , Navigate } from "react-router-dom"; //para que este contenido se muestre debemos agregarle el outlet
import useAuth from "../hooks/useAuth";

//Componentes
import Header from "../components/Header";
import Footer from "../components/Footer";



export default function RutaProtegida() {
    const {auth , cargando} = useAuth();

    console.log(auth);
    console.log( cargando);

    if(cargando) return <p>Cargando..</p>
  return (
    <>
    <Header />    
            {auth ?._id ? 
            (
                <main className="container mx-auto mt-10">
                    <Outlet/>
                </main>) 
            : <Navigate to='/'/>}
    <Footer />
    </>
  )
}
