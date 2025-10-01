import { Outlet } from "react-router-dom"

//Este es como el padre o lo primero que se muestra y usamos outlet para mostrar al hijo que es el LOGIN

const AuthLayout = () => {
  return (
    <>
    <h1>Desde layout</h1>
    <main className="container mx-auto md:grid md:grid-cols-2 mt-12 gap-10 p-5 items-center">

         <Outlet/>

    </main>
    </>
  )
}

export default AuthLayout