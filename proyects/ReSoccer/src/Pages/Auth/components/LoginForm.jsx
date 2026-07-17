import { useForm } from "react-hook-form"

//import { MdAlternateEmail } from "react-icons/md";
//import { RiLockPasswordLine } from "react-icons/ri";


export function LoginForm( {onSubmit}) {

    const {register,formState:{errors},handleSubmit} = useForm();

    return (
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>

                                <label htmlFor="email">Correo Electrónico</label>

                                <div className="input">

                                    {/* <div className="login-form-logo"><MdAlternateEmail style={{ width: '20px', height: 'auto',color: 'white'}}/></div> */}
                                    <input id="email" placeholder="fnuwfbu@mail.com"  
                                    {...register("mail",{required:true,pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/})}
                                    className={errors.mail ? "input-error" : ""}
                                    >   
                                    </input>
                                    

                                </div>
                                
                                {errors.mail?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                {errors.mail?.type === 'pattern' && (<p className="error-msg">⚠️ Formato de Email Invalido ⚠️</p>)}


                                <label htmlFor ="password">Contraseña</label>
                                <div className="input">

                                   {/* <div className="login-form-logo"><RiLockPasswordLine style={{ width: '20px', height: 'auto', color:'white' }}/></div> */}
                                   <input id="password" type="password" placeholder="********" {...register("pass", { required: true,min:8})}
                                   className={errors.pass ? "input-error" : ""}
                                   ></input> 

                                </div>
                                {errors.pass?.type === 'required' && (<p className="error-msg">⚠️ Este campo es obligatorio ⚠️</p>)}
                                {errors.pass?.type === 'min' && (<p className="error-msg">⚠️ La Contraseña debe tener al menos 8 Caracteres ⚠️</p>)}


                                <button id ="log-button" type="submit">Iniciar Sesion</button>
                            </form>
    )

}