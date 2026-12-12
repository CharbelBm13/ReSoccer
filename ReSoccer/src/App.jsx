import {Home} from "./Pages/home/Home.jsx";
import {Routes, Route} from "react-router-dom";
import {Fields} from "./Pages/fields/Fields.jsx";
import {Reserves} from "./Pages/reserves/Reserves.jsx";
import {Login} from "./Pages/Auth/Login.jsx";
import { Register } from "./Pages/Auth/Signup.jsx";
import { Profile } from "./Pages/profile/Profile.jsx";
import { Edit } from "./Pages/profile/Edit.jsx";
import { EditField } from "./Pages/profile/EditField.jsx";

import { AuthProvider } from "./Context/AuthProvider.jsx";

function App() {

  return (
    <AuthProvider>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fields" element={<Fields />} />
          <Route path="/reserves" element={<Reserves />} />
          <Route path ="/login" element = {<Login/>}/>
          <Route path="/register" element = {<Register/>}/>
          <Route path="/profile" element={<Profile />} />
          <Route path="/users/edit/:id" element={<Edit />} />
          <Route path="/fields/edit/:field_id" element={<EditField />} />
      </Routes> 
    </AuthProvider>
  );
}

export default App;