import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home.tsx";
import Patrones from "./components/Patrones.tsx";
import Add from "./components/Add.tsx";
import PatronPage from "./components/PatronPage.tsx";
function App() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/patrones" element={<Patrones/>}/>
                <Route path="/patrones/add" element={<Add/>}/>
                <Route path="/patrones/:id" element={<PatronPage />}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App
