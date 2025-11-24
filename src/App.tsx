 
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import StaffMember from './assets/pages/staff'
import './App.css'
import HandleInput from './assets/pages/exercise'


function App() {
   

  return (
    <>
    <Router>
      <Routes>
        <Route path="/exe" element={<HandleInput/>}></Route>
<Route path="/staff" element={ <StaffMember/>}></Route>

      </Routes>
    </Router>
      
         
    </>
  )
}

export default App
