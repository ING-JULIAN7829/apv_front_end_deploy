import {useState ,useEffect , createContext } from 'react'; //EL create context nos permite acceder al state de forma global
import clienteAxios from '../config/axios';
const AuthContext = createContext();

const AuthProvider = ({children}) => { //Para tener los hijos que ya definimos en el app.jsx
    const [cargando , setCargando] = useState(true); //para la consulta en el login
    //Aqui definimos el state que estara de forma global
    //de esta forma ya tenemos disponible este state en todos los componentes
    const[auth ,  setAuth ] = useState(null); 


    useEffect(() => {
        const autenticarUsuario = async () => {
            const token = localStorage.getItem('token');

            if(!token) {
                setCargando(false);
                return;
            }
            const config = {
                headers: { //para enviar los componentes como en postman
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }
            try {
                const {data} = await clienteAxios('/veterinarios/perfil', config)//no se especifica por que por default es get
                setAuth(data.perfil);
            } catch (error) {
                setAuth({});
                console.log(error.response.data.msg)
            }

            setCargando(false); // en este punt ya hizoo todo el proceso de arriba de forma correcta

        }
        autenticarUsuario();
    }, []); //Para que se ejecute una sola vez
    //En el value ponemos a disposicion los state que se necesiten usar

    const cerrarSesion = () => {
        localStorage.removeItem('token')    //borramos el token de localstorage
        setAuth({}); //Volvemos a dejar la autenticacion como vacia
    }

    const actualizarPerfil = async (datos) => {
        const token = localStorage.getItem('token');
        if(!token) {
            setCargando(false);
            return;
        }
        const config = {
            headers: { //para enviar los componentes como en postman
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }
        
       
            try {
                const url = `/veterinarios/perfil/${datos._id}`;
                
                const {data} = await clienteAxios.put(url , datos , config);
                return {
                    msg: 'Almacenado Correctamente' , 
                    error: false
                }
            } catch (error) {
                return {
                    msg: error.response.data.msg , 
                    error: true
                }
            }
    }

    const guardarPassword = async (datos) => {
            const token = localStorage.getItem('token');

            if(!token) {
                setCargando(false);
                return;
            }
            const config = {
                headers: { //para enviar los componentes como en postman
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }


            try {
                const url = '/veterinarios/actualizar-password'

                const {data} = await clienteAxios.put(url , datos , config);
                return {
                    msg:data.msg,
                    error: false
                }
            } catch (error) {
                return {
                    msg: error.response.data.msg , 
                    error: true
                }
            }



    }

    return(
     <AuthContext.Provider
        value={{
            auth,
            setAuth,
            cargando,
            cerrarSesion , 
            actualizarPerfil ,
            guardarPassword
        }}
     >
        {children}
     </AuthContext.Provider>
    )
}

export {
    AuthProvider
}

export default AuthContext;