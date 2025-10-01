import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';  //Es un hook que permite obtener los datos de la url
//import axios, { Axios } from 'axios'; //Consulta de api -> PAARECIDO A FETCH -> Como ya lo usamos en cliente axios no es necesario importarlo de nuevo
import Alerta from '../components/Alerta';

import clienteAxios from '../config/axios'; //para ahorrar codigo


const ConfirmarCuenta = () => {
  const params = useParams();
  const { token } = params;

  const [cuentaConfirmada, setCuentaConfirmada] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState('');

  //En react 18 para adelante los useeffect se ejucatn dos veces entonces debemos hacer esto para evitar la doble consulta a la api en el front
  const ejecutado = useRef(false);
  useEffect(() => {
    if (ejecutado.current) return;
    ejecutado.current = true;



    const confirmarCuenta = async () => {
      try {
        const url = `/veterinarios/confirmar/${token}`;
        const { data } = await clienteAxios(url); //Este metodo es get ya que es el default
        setCuentaConfirmada(true);
        setAlerta({
          msg: data.msg,
        })
        console.log('tin');
      } catch (error) {
        setAlerta({
          msg: error.response.data.msg,
          error: true
        });
        console.log('tan');
      }
      setCargando(false);
    }
    confirmarCuenta();
  }, [token]) //El arreglo es para que se ejecute una sola vez


  return (
    <>
      <div>
        <h1 className="text-indigo-600 font-black text-6xl">
          Confirma tu Cuenta y Comienza a Administrar {""}
          <span className="text-black">Tus pacientes</span>
        </h1>
      </div>
      <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">

        {!cargando &&
          <Alerta
            alerta={alerta}
          />

        }
        {cuentaConfirmada &&


          <Link
            className="block text-center my-5 text-gray-500"
            to="/">Iniciar Sesion</Link>

        }


      </div>


    </>
  )
}

export default ConfirmarCuenta