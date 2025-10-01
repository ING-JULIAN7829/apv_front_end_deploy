import { createContext , useState , useEffect } from "react";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";


const PacientesContext = createContext()
//Asi deben crear los context

//es de donde vienen los datos
const PacientesProvider = ({children}) => {
    const [pacientes , setPacientes] = useState([]); //Dentro del return en el value ponemos los state que queremos hacer visibles en el context
    //CUando cargue este componente mando a llamar la api

    const [paciente , setPaciente] = useState({});
    //para que los pacientes carguen de forma correcta -> Ya que al iniciar sesion no cargan y debemos recargar la pagina 
    const {auth} = useAuth();

    useEffect(() => {
        const obtenerPacientes = async () => {
            try {
                const token = localStorage.getItem('token');

                if(!token) return
                
                const config = { //Recordar que esta configuracion se da por que para hacer la peticion debemos estar autenticados
                headers: {
                    "Content-Type": "application/json" ,
                    Authorization: `Bearer ${token}`
                }

                }   

                const {data} = await clienteAxios('/pacientes' , config) ;
                setPacientes(data);
            } catch (error) {
                console.log(error);
            }
        }
        obtenerPacientes()
    },[pacientes , auth]) //Se ejecuta una sola vez
    const guardarPaciente = async (paciente) => {
           const token = localStorage.getItem('token');
                const config = {
                    headers: {
                        "Content-Type": "application/json" ,
                        Authorization: `Bearer ${token}`
                    }
                }
        if(paciente.id) {
            try {
                const {data } = await clienteAxios.put(`/pacientes/${paciente.id}` , paciente , config);
                const pacientesActualizado = pacientes.map(pacienteState => pacienteState._id === data._id ? data : pacienteState);
                setPacientes(pacientesActualizado);
            } catch (error) {
                
            }

        } else {

            try {
             
                const {data} = await clienteAxios.post('/pacientes' , paciente , config )
                const { createdAt , updatedAt , __v , ...pacienteAlmacenado } = data //De esta forma creamos un objeto llamado paciente almacenado con los atributos que no sean los que pusimos dentro de los corchetes
                setPacientes([pacienteAlmacenado , ...pacientes]);
            } catch (error) {
                console.log(error.respnse.data.msg)
            }


        }

    }

    const setEdicion = (paciente) => {
        setPaciente(paciente);

    }

    const eliminarPaciente = async id=> {
        const confirmar = confirm('¿Confirmas que deseas eliminar el registro?');

        if(confirmar) {
            try {
                  const token = localStorage.getItem('token');
                const config = {
                    headers: {
                        "Content-Type": "application/json" ,
                        Authorization: `Bearer ${token}`
                    }
                }

                const {data} = await clienteAxios.delete(`/pacientes/${id}` , config);
                //Esta parte de aca la hacemos para sincronizar el state
                const pacientesActualizado = pacientes.filter( pacientesState => pacientesState._id !== id) //Filter -> nos permite agrupar coincidencias o diferencias
                setPacientes(pacientesActualizado);
            } catch (error) {
                console.log(error);
            }
        }

    }

    return(
        <PacientesContext.Provider
            value={{
                pacientes ,
                guardarPaciente , 
                setEdicion , 
                paciente , 
                eliminarPaciente
            }}
        >
            {children}
        </PacientesContext.Provider>
    )
}

export  {
    PacientesProvider
}

export default PacientesContext