import { useState } from "react";
import Alerta from "./Alerta";

import usePacientes from "../hooks/usePacientes"; //Nuestro custom hook
import { useEffect } from "react";
function Formulario() {
    const [nombre , setNombre] = useState('');
    const [propietario , setPropietario] = useState('');
    const [email , setEmail] = useState('');
    const [fecha , setFecha] = useState('');
    const [sintomas , setSintomas] = useState('');
    const[id,setId] = useState('');

    const[alerta , setAlerta ]= useState({});

    const {guardarPaciente , paciente} = usePacientes();

    useEffect(() => {
        if(paciente?.nombre){ //SI paciente existe trata de acceder al nombre si no lo marca como false
            setNombre(paciente.nombre);
            setPropietario(paciente.propietario);
            setEmail(paciente.email);
            setFecha(paciente.fecha);
            setSintomas(paciente.sintomas);
            setId(paciente._id);
            

        }
    },[paciente]); //Aqui es la dependencia por que debe existir paciente  -> Siempre se ejecuta almenos una vez -> Siempre que cambie el state paciente se ejecuta e effect


    const handleSubmit = e => {
        e.preventDefault()

        //validar el formulario

        if([nombre , propietario , email , fecha , sintomas].includes('')) {
            setAlerta({
                msg: 'Todos los campos son oligatorios' ,
                error: true
            })
            return;
        }

        guardarPaciente({nombre , propietario , email , fecha , sintomas ,id})
        setAlerta({
            msg:'Guardado Correctamente'
            });
            setNombre('');
            setPropietario('');
            setEmail('');
            setFecha('');
            setSintomas('');
            setId('');

    }

        const formatearFecha = (fecha) => {
        const nuevaFecha = new Date(fecha);
        return new Intl.DateTimeFormat('es-ES', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(nuevaFecha);
        };

        



    const {msg} = alerta
  return (
    <>
        
        <h2 className="font-black text-3xl text-center">Administrador de Pacientes</h2>
        <p className="text-xl text-center mb-10 mt-5 font-bold">
            Añade tus pacientes y {''}
            <span className="text-indigo-600 font-bold">Administralos</span>
        </p>   
        {msg && <Alerta  alerta={alerta} />} 
        <form className="bg-white py-10 px-5 mb-10 lg:mb-0 shadow-md rounded-md"
              onSubmit={handleSubmit}
        >
            <div className="mb-5">
                    <label 
                    htmlFor="nombre"
                    className="text-gray-700 uppercase font-bold"
                    >Nombre Mascota:</label>
                    <input 
                        id="nombre"
                        type="text"
                        placeholder="Nombre de la mascota"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md "
                        value={nombre}
                        onChange={ e => setNombre(e.target.value) }

                    />
            </div>
            <div className="mb-5">
                    <label 
                    htmlFor="propitario"
                    className="text-gray-700 uppercase font-bold"
                    >Propietario:</label>
                    <input 
                        id="propietario"
                        type="text"
                        placeholder="Nombre del Propietario"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md "
                          value={propietario}
                        onChange={ e => setPropietario(e.target.value) }
                    />
            </div>
            <div className="mb-5">
                    <label 
                    htmlFor="email"
                    className="text-gray-700 uppercase font-bold"
                    >Email:</label>
                    <input 
                        id="email"
                        type="email"
                        placeholder="Email"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md "
                          value={email}
                        onChange={ e => setEmail(e.target.value) }
                    />
            </div>
            <div className="mb-5">
                    <label 
                    htmlFor="fecha"
                    className="text-gray-700 uppercase font-bold"
                    >Fecha Alta:</label>
                    <input 
                        id="fecha"
                        type="date"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md "
                        value={fecha}
                        onChange={ e => setFecha(e.target.value) }
                    />
            </div>
             <div className="mb-5">
                    <label 
                    htmlFor="sintomas"
                    className="text-gray-700 uppercase font-bold"
                    >Sintomas:</label>
                    <textarea 
                        id="sintomas"
                        
                        placeholder="Describe los sintomas"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md  "
                          value={sintomas}
                        onChange={ e => setSintomas(e.target.value) }
                    />
            </div>
            <input 
                type="submit"
                className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-800 cursor-pointer transition-colors"
                value={id ? 'Guardar Cambios' : 'Agregar Paciente'}
            />
        </form>
    </>
)
}

export default Formulario