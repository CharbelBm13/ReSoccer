export function ListOfUsers({ users }) {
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
        </tr>
      ))}
    </tbody>
  </table>
  
</div>
        )
}