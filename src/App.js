
// import Home from "./pages/home/Home";
// import Profile from "./pages/profile/Profile";
// function App(){
  
//   return <Profile/>
    
// }

// export default App;




import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import Profile from "./pages/profile/Profile";
function App() {
  return (
    
    <Router>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route path="/profile/:username" element={<Profile />} />
        
      </Routes>

    </Router>
  );
  return <Profile/>
  
  
}

export default App;