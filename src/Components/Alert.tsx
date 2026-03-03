
import React from "react";

interface AlertProps{
    latestValue: number;
    threshold?: number;
}

const Alert: React.FC<AlertProps> = ({latestValue, threshold = 80}) =>{
    if(latestValue > threshold){
        return(
            <div style={{ color: "red", fontWeight: "bold" }}>
                ⚠️ Alerta: valor {latestValue} supera el limite previsto ({threshold})!
            </div>
        );
    }
    return null;
};

export default Alert;

