//Para manejar diferentes rutas o paginas dentro de react debemos instalar react-router-dom
import { BrowserRouter , Routes , Route} from 'react-router-dom'
import AuthLayout from './layout/AuthLayout'

import { Login } from './paginas/Login'
import Registrar from './paginas/Registrar'
import OlvidePassword from './paginas/OlvidePassword'
import ConfirmarCuenta from './paginas/ConfirmarCuenta'
import { NuevoPassword } from './paginas/NuevoPassword'
import AdministrarPacientes from './paginas/AdministrarPacientes'
import EditarPefil from './paginas/EditarPefil'
import CambiarPassword from './paginas/CambiarPassword'

import RutaProtegida from './layout/RutaProtegida'

import { AuthProvider } from './context/AuthProvider';
import { PacientesProvider } from './context/PacientesProvider'


/*Route nos ayuda a definir cierto diseño en comun para cada una de las paginas
  Tambien definimos el routing  
*/

function App() {
  console.log(import.meta.env.VITE_BACKEND_URL); //Asi se ven las variables de entorno cuando usamos vite
  //Para que en vite funcionen las variables de entorno deben empezar con VITE el nombre de las variables

  //para usar el state global debemos encerrar todos los componentes dentro de el 
  return (
    <BrowserRouter>
      <AuthProvider>
        <PacientesProvider>
        <Routes>
          <Route path="/" element={<AuthLayout/>}>
              <Route index element={<Login/>}/>
              <Route path="registrar" element={<Registrar/>}/>
              <Route path="olvide-password" element={<OlvidePassword/>}/>
              <Route path="olvide-password/:token" element={<NuevoPassword/>}/>
              <Route path="confirmar/:token" element={<ConfirmarCuenta/>}/>

          </Route>
          <Route path='/admin' element={<RutaProtegida/>}>
              <Route index element={<AdministrarPacientes/>} />
              <Route path="perfil" element={<EditarPefil />} />
              <Route path="cambiar-password" element={<CambiarPassword />} />

          </Route>
        </Routes>
        </PacientesProvider>
      </AuthProvider>
    </BrowserRouter>

  )
}

export default App
