import { useEffect , useState } from "react";
import { AuthProvider } from "../context/AuthProvider";
import AdminNav from "../components/AdminNav";
import useAuth from "../hooks/useAuth"; // para poder acceder a la inf
import Alerta from "../components/Alerta";
function EditarPefil() {

    const {auth , actualizarPerfil} = useAuth(); //Extraemos la informacion de la sesion que tenemos

    const[perfil , setPerfil] = useState({});//Este lo creamos para no modificar el state local por ahora 

    const[alerta , setAlerta ] =useState({});
    useEffect(() => {
        setPerfil(auth);
    },[auth]) //Cada vez que auth cambie se ejecuta


    const handleSubmit = async e => {
        e.preventDefault();
        const{nombre , email} = perfil;

        if([nombre , email].includes('')) {
            setAlerta({
                msg:'Email y nombre son obligatorios' ,
                error: true
            })
        }
       const resultado = await actualizarPerfil(perfil);
       setAlerta(resultado);
    }

    const{msg} = alerta;

    return (
    <>
         <AdminNav />
         <h2 className="font-black text-3xl text-center mt-10 ">Editar Perfil</h2>
         <p className="text-xl mt-5 mb-10 text-center">Modifica tu {''} 
             <span className="text-indigo-600 font-bold">Informacion Aqui</span>
             
         </p> 

         <div className="flex justify-center">
            <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
                {msg && <Alerta alerta={alerta} />}
                <form 
                    onSubmit={handleSubmit}>
                    <div className="my-3">
                        <label htmlFor="" className="uppercase font-bold text-gray-600">Nombre:</label>
                        <input 
                        type="text"
                        className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                        name="nombre"
                        value= { perfil.nombre || '' } //De esta forma evitamos el errr inicial  -> La tecnica funciona gracias a name
                        onChange={e => setPerfil({
                            ...perfil , 
                            [e.target.name] : e.target.value //De esta forma lo podemos colocar en perfil sin perder el state
                        })}
                        
                        />
                    </div>
                    <div className="my-3">
                        <label htmlFor="" className="uppercase font-bold text-gray-600">Sitio Web:</label>
                        <input 
                        type="text"
                        className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                        name="web"
                        value= { perfil.web || '' } //De esta forma evitamos el errr inicial 
                        onChange={e => setPerfil({
                            ...perfil , 
                            [e.target.name] : e.target.value //De esta forma lo podemos colocar en perfil sin perder el state
                        })}

                        />
                    </div>
                    <div className="my-3">
                        <label htmlFor="telefono" className="uppercase font-bold text-gray-600">Telefono:</label>
                        <input 
                        type="text"
                        className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                        name="telefono"
                        value= { perfil.telefono || '' } //De esta forma evitamos el errr inicial 
                        onChange={e => setPerfil({
                            ...perfil , 
                            [e.target.name] : e.target.value //De esta forma lo podemos colocar en perfil sin perder el state
                        })}
                        />
                    </div>
                    <div className="my-3">
                        <label htmlFor="" className="uppercase font-bold text-gray-600">Email:</label>
                        <input 
                        type="email"
                        className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                        name="email"
                        value= { perfil.email || '' } //De esta forma evitamos el errr inicial 
                        onChange={e => setPerfil({
                            ...perfil , 
                            [e.target.name] : e.target.value //De esta forma lo podemos colocar en perfil sin perder el state
                        })}
                        />
                    </div>

                    <input 
                        type="submit"
                        value="Guardar Cambios"
                        className="bg-indigo-700 px-10 py-3 font-bold text-white rounded-lg uppercase w-full mt-5 cursor-pointer"
                    />
                </form>
            </div>
         </div>
 
    </>

    )
}

export default EditarPefil