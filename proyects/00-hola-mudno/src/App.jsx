import './App.css'
import { TwitterCard } from './TwitterCard'


export function App(){

  //const format = (userName) => `@${userName}`
  const users = [
    {
      userName : "dsimons_",
      name : "Simon Perez",
      isFollowing : true
    },
    {
      userName : "midudev",
      name : "Miguel Duran",
      isFollowing : false
    }
  ]

    return (
      <div className='App'>

        {
          users.map (({userName, name, isFollowing}) => (

              <TwitterCard 
              key={userName}
              userName = {userName} 
              initialIsFollowing={isFollowing}
              >
                {name}
              </TwitterCard>
            
          ))
        }
        

       </div>
     
    )

}