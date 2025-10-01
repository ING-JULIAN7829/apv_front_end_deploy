import { Link } from "react-router-dom" //para mejores links
import { useState } from "react" //Son tipos de estados o los eventos en este caso para validar los inputs
import Alerta from "../components/Alerta"; //Una alerta que usamos como componente reutilizable
//import axios from 'axios';
import clienteAxios from "../config/axios";

const Registrar = () => {
   const [nombre , setNombre] = useState('');
   const [email , setEmail] = useState('');
   const [password , setPassword] = useState('');
   const [repetirPassword , setRepetirPassword] = useState('');
   const [alerta , setAlerta] = useState('');
   
   const handleSubmit = async e => {
    e.preventDefault();

    //Validacion de campos
    if([nombre , email , password , repetirPassword].includes('')) {
        setAlerta({msg: 'Hay Campos Vacios' , error: true});
        return;
    }  
    if(password !== repetirPassword) {
        setAlerta({msg: 'Los Password no son iguales' , error: true});
        return;
    }
    if(password.length < 6) {
        setAlerta({msg: 'El Password es muy corto, agrega minimo 6 caracteres' , error: true});

        return;
    }

    setAlerta({});//Definimos la alerta como vacio si no hay problema

    //Crear el usuario en la api -> Debemos instalar una libreria llamada axios
     
    try{
        await clienteAxios.post('/veterinarios' , {nombre , email , password})//Le ponemos post por que get es el default
        setAlerta({
            msg: 'Creado correctamente revisa tu email' ,
            error: false
        })
    } catch(error) {
        //console.log(error.response); //Es lo que escribimos en el backend
        setAlerta({
            msg: error.response.data.msg , 
            error: true
        })
    }



    }
    //para evitar que la alerta despues de errar y completarla bien se quede ahi con las clases
    const {msg} = alerta
   
    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">
                    Crea tu Cuenta y Administra {""}
                    <span className="text-black">Tus pacientes</span>
                </h1>
            </div>
            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
                { msg && <Alerta
                    alerta={alerta}
                />}
                <form 
                    onSubmit={handleSubmit}
                    >
                    <div className="my-5">
                        <label
                            className="uppercase text-gray-600 block text-xl font-bold"
                        >
                            Nombre:
                        </label>
                        <input
                            type="text"
                            placeholder="Tu Nombre"
                            className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                            value={nombre}
                            onChange={ e => setNombre(e.target.value)}
                        />
                    </div>
                    <div className="my-5">
                        <label
                            className="uppercase text-gray-600 block text-xl font-bold"
                        >
                            Email:
                        </label>
                        <input
                            type="email"
                            placeholder="Tu Email"
                            className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                            value={email}
                            onChange={ e => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="my-5">
                        <label
                            className="uppercase text-gray-600 block text-xl font-bold"
                        >
                            Password:
                        </label>
                        <input
                            type="password"
                            placeholder="Tu Password"
                            className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                            value={password}
                            onChange={ e => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="my-5">
                        <label
                            className="uppercase text-gray-600 block text-xl font-bold"
                        >
                            Repetir Password:
                        </label>
                        <input
                            type="password"
                            placeholder="Repite tu Password"
                            className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                            value={repetirPassword}
                            onChange={ e => setRepetirPassword(e.target.value)}
                        />
                    </div>

                    <input
                        type="submit"
                        value="Iniciar Sesion"
                        className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white 
                            uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-900
                            md:w-auto"
                    />
                </form>
                <nav className="mt-10 lg:flex lg:justify-between ">
                    <Link
                        className="block text-center my-5 text-gray-500"
                        to="/">¿Ya tienes una cuenta? Inicia Sesion</Link>
                    <Link
                        className="block text-center my-5 text-gray-500"
                        to="/olvide-password">Olvide mi password</Link>
                </nav>
            </div>


        </>
    )
}

export default Registrar