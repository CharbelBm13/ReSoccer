import { useForm } from "react-hook-form"

import { MdAlternateEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";


export function LoginForm( {onSubmit}) {

    const {register,formState:{errors},handleSubmit} = useForm();

    return (
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>

                                <label htmlFor="email">Email</label>

                                <div className="input">

                                    <div className="login-form-logo"><MdAlternateEmail style={{ width: '20px', height: 'auto',color: 'white'}}/></div>
                                    <input id="email" placeholder="Correo Electrónico"  
                                    {...register("mail",{required:true,pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/})}
                                    style={{
                                        border: errors.mail ? "2px solid red" : "1px solid #ccc"
                                    }}>   
                                    </input>
                                    

                                </div>
                                
                                {errors.mail?.type === 'required' && "Este campo es obligatorio"}
                                {errors.mail?.type === 'pattern' && "Formato de Email Invalido"}


                                <label htmlFor ="password">Contraseña</label>
                                <div className="input">

                                   <div className="login-form-logo"><RiLockPasswordLine style={{ width: '20px', height: 'auto', color:'white' }}/></div>
                                   <input id="password" placeholder="Contraseña" {...register("pass", { required: true})}></input> 

                                </div>
                                {errors.pass?.type === 'required' && "Este campo es obligatorio"}


                                <button id ="log-button" type="submit">Iniciar Sesion</button>
                            </form>
    )

}