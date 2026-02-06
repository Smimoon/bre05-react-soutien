import {useState} from 'react';
import Actif from './Actif.jsx';
const Onglets = (props) => {
    const [currentTab, setCurrentTab] = useState("description");
    
    function handleClick() {
        setCurrentTab(event.target.name);
        event.target.className = "active-tab";
    } 
    return(
        <div className="exercise-container">
            <div className="flex-row">
                <button className={`${currentTab==="description" ? "active-tab":""}`} onClick={handleClick} name="description">Description</button>
                <button className={`${currentTab==="specs" ? "active-tab":""}`} onClick={handleClick} name="specs">Spécifications</button>
                <button className={`${currentTab==="avis" ? "active-tab":""}`} onClick={handleClick} name="avis">Avis (12)</button>
            </div>
            
            <Actif currentTab = {currentTab}/>
          
        </div>
    
    
    )
    
}

export default Onglets;