import { useState } from "react"

export function TwitterCard({formatUserName,userName, children, initialIsFollowing}){

    const [isFollowing, setIsFollowing] = useState(initialIsFollowing) //Esto crea un Array de dos elementos, donde el primero contiene el valor y el 2 la funcion que permite actualizar dicho valor o estado

    const imageSrc = `https://unavatar.io/${userName}`
    const text = isFollowing ? 'Siguiendo' : 'Seguir' //Es como realizar un pequeño if, dependiendo de estado en el que se encuentre
    const buttonClassName = isFollowing ? 'tw-Card-follow is-following' : 'tw-Card-follow'

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }

    return (
        <article className='tw-Card'>
            <header className='tw-Card-Header'>
                <img className="tw-Card-avatar" src={imageSrc} alt="Avatar de mi compadre" />
            </header>

            <div className="tw-Card-info">
                <strong className='tw-Card-Name'>{children}</strong>
                <span className='tw-Card-userName'>@{userName}</span> 
            </div>

            <aside>
                <button className= {buttonClassName} onClick={handleClick} > 
                    <span className="tw-card-text">{text} </span>
                    <span className="tw-Card-stopFollow">Dejar de Seguir</span>
                </button>
            </aside>
        </article>
    )
 
}
//{formatUserName(userName)}