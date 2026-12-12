import { useForm } from "react-hook-form"


export function EditForm( {onSubmit,usuario}) {

    const {register,formState:{errors},handleSubmit} = useForm({

                        defaultValues: {
                            nombre: usuario.name,
                            apellido: usuario.lastname,
                            mail: usuario.email,
                            phone: usuario.phone,
                            age: usuario.age,
                            role: usuario.role
                        }
                    });



    return (
        <form className="edit-form" onSubmit={handleSubmit(onSubmit)}>

                                {/* NOMBRE Y APELLIDO */}

                                <label htmlFor ="name">Nombre y Apellido</label>
                                <div className="input">

                                    <div className="sep-input">
                                        <input id="name"
                                        {...register("nombre",{required:true})}
                                        className={errors.nombre ? "input-error" : ""}
                                        >
                                        </input>
                                        {errors.nombre?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}

                                    </div>
                                    
                                    <div className="sep-input">
                                        <input id="lastname" 
                                        {...register("apellido",{required:true})}
                                        className={errors.apellido ? "input-error" : ""}
                                        >
                                        </input>
                                        {errors.apellido?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                    </div>
                                    
                                </div>

                                
                               
                                {/* EMAIL */}

                                <label htmlFor="email">Email</label>
                                <div className="input">

                                    <input id="email"
                                    {...register("mail",{required:true,pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/})}
            
                                    className={errors.mail ? "input-error" : ""}>  
                                     
                                    </input>
                                    

                                </div>
                                
                                {errors.mail?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                {errors.mail?.type === 'pattern' && (<p className="error-msg">⚠️ Formato de Email Invalido ⚠️</p>)} 

                                <label htmlFor ="telef">Teléfono y Edad</label>

                                <div className="input">

                                    <div className="sep-input">

                                        <input type ="number"  id="telef" 
                                        {...register("phone",{required:true, pattern:/^[0-9]{9}$/})}
                                        className={errors.phone ? "input-error" : ""}
                                        >
                                        </input>
                                        {errors.phone?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                        {errors.phone?.type === 'pattern' && (<p className="error-msg">⚠️ Formato de Teléfono no Válido ⚠️</p>)}

                                    </div>
                                     

                                    <div className="sep-input">

                                        <input id="edad" type="number"
                                        {...register("age",{required:true, min:16})}
                                        className={errors.age ? "input-error" : ""}
                                        >
                                        </input>
                                        {errors.age?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                        {errors.age?.type === 'min' && (<p className="error-msg">⚠️ Debe tener 16 años ⚠️</p>)}
                                    </div>
                                    
                                    
                                </div>

                                


                                {/* CONTRASEÑA */}

                                <label htmlFor ="password">Contraseña</label>
                                <div className="input">

                                   <input type="password" id="password"
                                    {...register("pass")}
                                    className={errors.pass ? "input-error" : ""}
                                   >
                                   </input> 

                                </div>


                                {/*ROL*/}

                                <label htmlFor ="roll">Rol</label>
                                <div className="input">
                                    <select id="roll" {...register("role",{required:true})} className={errors.rol ? "input-error" : ""}>
                                        <option value="1">Administrador</option>
                                        <option value="2">Dueño</option>
                                        <option value="3">Usuario</option>
                                    </select>
                                </div>

                                {errors.rol?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}


                                <button id ="reg-button" type="submit">Editar</button>

                            </form>
    )

}