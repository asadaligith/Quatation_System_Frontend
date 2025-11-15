import {BrowserRouter as Router, Routes , Route, Navigate} from 'react-router-dom';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Home from './pages/Dashboard/Home';
import UserProvider from './context/UserContext';

function App() {

  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <>
    <UserProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Navigate to="/dashboard"/>}/>
          
          <Route path="/dashboard" element={<ProtectedRoute> <Home/> </ProtectedRoute>}/>
          
          <Route path="/Login" element={<Login/>}/>
          <Route path="/Signup" element={<Signup/>}/>
        </Routes>
      </Router>
      </UserProvider>
    </>
  )
}

export default App
