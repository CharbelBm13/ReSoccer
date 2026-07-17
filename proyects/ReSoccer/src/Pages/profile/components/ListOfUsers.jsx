import { TbEdit } from "react-icons/tb";
import { RiDeleteBinLine } from "react-icons/ri";

import { useAuth } from "../../../Context/useAuth.jsx";
import { eliminarUsuario } from "../services/eliminarUsuario";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2"; //libreria simple para un mensaje de alerta cunaod se quiera eliminar a un usuario





export function ListOfUsers({ users,setUsuarios}) {

  const {token} = useAuth()

  function handleDelete(id){
      Swal.fire({
        title: "¿Estas seguro de eliminar a este Usuario?",
        showCancelButton: true,
        icon: "warning",
        confirmButtonText: "Si",
        cancelButtonText: `No`
      }).then((result)=>{
        if (result.isConfirmed){
        eliminarUsuario(id,token).then(()=>{

          setUsuarios(prev =>
              prev.filter(usuario => usuario.user_id !== id)
          );
          
            Swal.fire({
              title: "¡Eliminado!",
              text: "El usuario ha sido eliminado correctamente.",
              icon: "success"
            });
          })
        }
      });
   
  }

  const navigate = useNavigate();
  return (

<div className="relative overflow-x-auto rounded-lg border shadow-md p-px">
        <div className=" px-6 py-4">
           <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-gray-900">
            Usuarios
            </h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
            {users.length}
            </span>
        </div>
        </div>
  <table className="min-w-max text-sm text-left text-gray-600">
    <thead className="  text-gray-700">
      <tr className ="table-row">
        <th className="px-8 py-4 font-semibold">Id</th>
        <th className="px-8 py-4 font-semibold">Rol</th>
        <th className="px-8 py-4 font-semibold">Nombre</th>
        <th className="px-8 py-4 font-semibold">Apellido</th>
        <th className="px-8 py-4 font-semibold">Email</th>
        <th className="px-8 py-4 font-semibold">Teléfono</th>
        <th className="px-8 py-4 font-semibold">Edad</th>
        <th className="px-8 py-4 font-semibold">Acciones</th>
      </tr>
    </thead>

    <tbody >
      {users.map((usuario) => (
        <tr
          key={usuario.user_id}
          className=" hover:bg-gray-50 transition-colors table-row"
        >
            <td className="px-8 py-5 ">{usuario.user_id}</td>
            <td className="px-8 py-5 ">{usuario.role}</td>
            <td className="px-8 py-5 ">{usuario.name}</td>
            <td className="px-8 py-5 ">{usuario.lastname}</td>
            <td className="px-8 py-5 ">{usuario.email}</td>
            <td className="px-8 py-5 ">{usuario.phone}</td>
            <td className="px-8 py-5 ">{usuario.age}</td>
            <td className="px-8 py-5 ">
              <button type ="button" className="bg-transparent border-none p-0" onClick={() => {
                  navigate(`/users/edit/${usuario.user_id}`, {
                      state: usuario
                  });
              }}>
                <TbEdit  style={{ color: 'blue', height: '1.5rem', width: '1.5rem' }}/>
              </button>
              <button type ="button" className="bg-transparent border-none p-0" onClick={() => handleDelete(usuario.user_id)}>
                <RiDeleteBinLine  style={{ color: 'red', height: '1.5rem', width: '1.5rem' }}/>
              </button>
            </td>
        </tr>
      ))}
    </tbody>
  </table>
  
</div>
        )
}