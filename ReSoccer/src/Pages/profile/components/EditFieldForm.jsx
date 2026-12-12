import { useForm } from "react-hook-form"


export function EditFieldForm( {onSubmit,field}) {

    const {register,handleSubmit} = useForm({

                        defaultValues: {
                            name: field.name,
                            location: field.location,
                            price: field.price,
                            players: field.players,
                            field_type: field.field_type,
                            img_url: field.img_url,
                            hora_ini: field.hora_ini,
                            hora_fin: field.hora_fin,
                            user_id: field.user_id,
                            description: field.description
                        }
                    });



    return (
        <div className="add-field">
            <form className="add-field-form" onSubmit={handleSubmit(onSubmit)}>

                                {/* NOMBRE Y Ubicación */}

                                
                                <div className="input">
                                    <label htmlFor ="name">Nombre</label>
                                    <input id="name" placeholder="La veguita" required {...register("name")}></input>
                                </div>


                                <div className="input">
                                    <label htmlFor ="location">Ubicación</label>
                                     <input id="location" placeholder="Av. San Juan Bosco" required {...register("location")}></input>
                                </div>
                                
                               
                                {/* PRECIO */}

                                <div className="input">
                                    <label htmlFor="price">Precio</label>
                                    <input id="price" type="number" placeholder="30€"  required {...register("price")}></input>
                                
                                </div>
                             
                                {/* CAPACIDAD Y TIPO DE SUELO */}
                                <div className="input">
                                    
                                    <label htmlFor ="players">Capacidad</label>
                                    <input type ="number"  id="players" placeholder="10" required {...register("players")}></input>
                                     
                                </div>

                                
                                <div className="input">

                                    <label htmlFor="field-type">Tipo Suelo</label>
                                    <select id="field-type" {...register("field_type")}>
                                        <option value="parqué">Parqué</option>
                                        <option value="Césped Artificial">Césped Artificial</option>
                                        <option value="Césped">Césped</option>
                                    </select>
                                        
                                </div>


                                {/* URL DE LA IMAGEN */}

                                
                                <div className="input">
                                    <label htmlFor ="image">Url Imagen</label>
                                    <input type="url" id="image" placeholder="Url Imagen" required {...register("img_url")}></input> 
                                </div>

                                {/* HORARIOS DE RESERVA */}
                                
                                
                                <div className="input">
                                    <label htmlFor ="hora_ini">Hora inicio de Reservas</label>
                                    <input id="hora_ini" type="time" required {...register("hora_ini")}></input> 
                                </div>

                                <div className="input">
                                    <label htmlFor ="hora_fin">Hora fin de Reservas</label>
                                    <input id="hora_fin" type="time" required {...register("hora_fin")}></input> 
                                </div>

                                {/* PROPIETARIO Y DESCRIPCIÓN */}

                                <div className="input">

                                    <label htmlFor="owners">Propietario</label>
                                    <select id="owners" {...register("user_id")}>
                                        <option value={field.user_id}>{field.user_id}</option>
                                    </select>
                                        
                                </div>

                                <div className="input">
                                    <label htmlFor ="description">Descripción del campo</label>
                                    <textarea id="description" placeholder="Descripción del campo" rows ="1" required {...register("description")}></textarea> 
                                </div>

                                <button id ="reg-button" type="submit">Editar Campo</button>

                            </form>
        </div>
    )

}