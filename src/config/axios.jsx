//Vamos a definir una url base para ahorrar el uso de variables de entorno 
import axios from "axios";

const clienteAxios = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`

});


export default clienteAxios
