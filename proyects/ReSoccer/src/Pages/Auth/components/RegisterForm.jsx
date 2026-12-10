import { useForm } from "react-hook-form"


export function RegisterForm( {onSubmit}) {

    const {register,formState:{errors},handleSubmit,watch} = useForm();
    const pass = watch("pass")

    return (
        <form className="register-form" onSubmit={handleSubmit(onSubmit)}>

                                {/* NOMBRE Y APELLIDO */}

                                <label htmlFor ="name">Nombre y Apellido</label>
                                <div className="input">

                                    <div className="sep-input">
                                        <input id="name" placeholder="Carlos"
                                        {...register("nombre",{required:true})}
                                        className={errors.nombre ? "input-error" : ""}
                                        >
                                        </input>
                                        {errors.nombre?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}

                                    </div>
                                    
                                    <div className="sep-input">
                                        <input id="lastname" placeholder="Barrera"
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

                                    <input id="email" placeholder="Correo Electrónico"  
                                    {...register("mail",{required:true,pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/})}
            
                                    className={errors.mail ? "input-error" : ""}>  
                                     
                                    </input>
                                    

                                </div>
                                
                                {errors.mail?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                {errors.mail?.type === 'pattern' && (<p className="error-msg">⚠️ Formato de Email Invalido ⚠️</p>)} 

                                <label htmlFor ="telef">Teléfono y Edad</label>

                                <div className="input">

                                    <div className="sep-input">

                                        <input type ="number"  id="telef" placeholder="657493242"
                                        {...register("phone",{required:true, pattern:/^[0-9]{9}$/})}
                                        className={errors.phone ? "input-error" : ""}
                                        >
                                        </input>
                                        {errors.phone?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                        {errors.phone?.type === 'pattern' && (<p className="error-msg">⚠️ Formato de Teléfono no Válido ⚠️</p>)}

                                    </div>
                                     

                                    <div className="sep-input">

                                        <input id="edad" type="number" placeholder="23" 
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

                                   <input type="password" id="password" placeholder="Contraseña"
                                    {...register("pass",{required:true,minLength:8})}
                                    className={errors.pass ? "input-error" : ""}
                                   >
                                   </input> 

                                </div>

                                {errors.pass?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                {errors.pass?.type === 'minLength' && (<p className="error-msg">⚠️ La Contraseña debe tener al menos 8 Caracteres ⚠️</p>)}
                                
                                {/* REPETIR CONTRASEÑA */}
                                
                                <label htmlFor ="repassword">Repetir Contraseña</label>
                                <div className="input">

                                   <input id="repassword" type="password" placeholder="Repetir Contraseña"
                                   {...register("repass",{required:true, validate: (value) => value === pass})}
                                   className={errors.repass ? "input-error" : ""}                                   >
                                    </input> 

                                </div>

                                 {errors.repass?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                 {errors.repass?.type === 'validate' && (<p className="error-msg">⚠️ Las Contraseñas deben de Coincidir ⚠️</p>)}

                                <button id ="reg-button" type="submit">Registrarse</button>

                            </form>
    )

}