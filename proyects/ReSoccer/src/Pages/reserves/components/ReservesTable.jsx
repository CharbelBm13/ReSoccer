//import { useAuth } from "../../../Context/useAuth.jsx";
import { TbClockHour9 } from "react-icons/tb";

export function ReservesTable() {
  
    //const {user} = useAuth()
    const todayDate = new Date();

    const tenDays = [];
    const hours = [
        "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00","21:00", "22:00"
    ];

    for (let i = 0; i < 10; i++) {
        const date = new Date(todayDate);
        date.setDate(todayDate.getDate() + i);
        tenDays.push({
            date: date.toLocaleDateString('es-ES', {day: '2-digit' }),
            weekDay: date.toLocaleDateString('es-ES', { weekday: 'short' })
        });
    }

    //console.log("Días de la semana:", tenDays); // Muestra los próximos 10 días de la semana con sus fechas correspondientes

    return (
    
    <div className="relative overflow-x-auto rounded-lg border box-shadow p-px">
            <div className=" px-6 py-4">
               <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-gray-900">
                Usuarios
                </h2>
    
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                </span>
            </div>
            </div>
      <table className="min-w-max text-sm text-left text-gray-600 border-collapse">
        <thead className="  text-gray-700">
          <tr>
            <th className="px-8 py-4 font-semibold logo"><TbClockHour9 style={{color: '#6EC1E4'}} />Hora</th>
            <th className="px-8 py-4 font-semibold">{tenDays[0].date} {tenDays[0].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[1].date} {tenDays[1].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[2].date} {tenDays[2].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[3].date} {tenDays[3].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[4].date} {tenDays[4].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[5].date} {tenDays[5].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[6].date} {tenDays[6].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[7].date} {tenDays[7].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[8].date} {tenDays[8].weekDay}</th>
            <th className="px-8 py-4 font-semibold">{tenDays[9].date} {tenDays[9].weekDay}</th>
          </tr>
        </thead>
    
        <tbody className=" divide-y divide-gray-200">
            {hours.map((hour) => (
                <tr
                key={hour}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                <td className="table-cell px-8 py-5">
                    {hour}
                </td>

                {tenDays.map((day) => (
                    <td key={`${day.date}-${hour}`} className="table-cell px-8 py-5">
                    {/* Aquí irán las reservas */}
                    </td>
                ))}
                </tr>
            ))}
        </tbody>
      </table>
      
    </div>
            )
    
}