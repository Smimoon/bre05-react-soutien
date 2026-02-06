import {useState} from 'react';
const Form = (props) => {
    const[choice, setChoice] = useState("");
    const handleChange = (event) => {
        setChoice(event.target.value);
        console.log(choice);
    };
    return(
        <div className="exercise-container">
            <h3>Inscription au Meetup React</h3>
            <label>Régime alimentaire :</label>
            <select onChange={handleChange}>
                <option value="none">Sans restriction</option>
                <option value="vege">Végétarien</option>
                <option value="vegan">Végétalien</option>
                <option value="autre">Autre (Allergies...)</option>
            </select>
        
            <div className="conditional-field">
                <label>Merci de préciser vos allergies :</label>
                <textarea placeholder="Ex: Arachides, Gluten..."></textarea>
            </div>
            <button style={{marginTop:"1rem"}, {width:"100%"}}>Confirmer l'inscription</button>
        </div>
    );
};

export default Form;