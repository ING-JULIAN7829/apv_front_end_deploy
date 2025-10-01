import {useContext } from 'react'; //Para extraer los datos que definimos 
import AuthContext from '../context/AuthProvider';

const useAuth = () => {
    //A esta funcion debemos mandarle que componente o en este caso que context es el que dara la info
    return useContext(AuthContext)
}

export default useAuth