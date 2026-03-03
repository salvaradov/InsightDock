

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

//import ChartPlaceholder from "./ChartPlaceholder";
import LineChart from "./LineChart";
import CryptoChart from "./CryptoChart";

function Dashboard(){

    return(
        <div className="dashboard-container">
        

            <div className="main-content">
                
                <Sidebar></Sidebar>

                <div className="content-area">

                    <h1 className="dashboard-title"> Bienvenido a InsightDock</h1>

                    <p className="dashboard-intro">Tu dashboard de datos en tiempo real aparece aqui.</p>

                    <CryptoChart></CryptoChart>


                    
                </div>
            </div>
        </div>

    );

    
}

export default Dashboard;