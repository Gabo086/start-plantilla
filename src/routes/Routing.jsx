import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import LandPage from "../pages/LandPage";

function Routing() {
    return(
        <Router>
            <Routes>
                <Route path="/" element={<LandPage/>}/>
            </Routes>
        </Router>
    )
}
export default Routing