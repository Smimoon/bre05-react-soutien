import {useState} from 'react';

const ReadMore = (props) => {
    const[isVisible, setIsVisible] = useState(false);
    
    function readMore() {
        let className = "";
        if(isVisible === false) {
            className = "hidden";
        }
        else {
            className = "content-extra";
        }
        return className;
    }
    
    function buttonChange() {
        let btn = "";
         if(isVisible === false) {
            btn = "Lire la suite";
        }
        else {
            btn = "Réduire";
            
        }
        return btn;
    }
    
    function handleClick() {
        if(isVisible === false) {
            setIsVisible(true);
        }
        else {
            setIsVisible(false);
        }
    }

    
    return(
    <div className="exercise-container">
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" alt="Plage" style={{width : "100%"}, {borderRadius : "4px"}, {marginBottom : "1rem"}} />
        <h2>Les trésors cachés de Bali</h2>
        <p>
            Bali, l'île des Dieux, offre bien plus que ses plages célèbres. Entre les rizières en terrasse d'Ubud et les temples sacrés nichés sur les falaises d'Uluwatu, chaque recoin raconte une histoire.
            <span className={readMore()}>
              Ne manquez pas la cascade de Sekumpul, souvent oubliée des touristes, qui nécessite une randonnée de 40 minutes mais offre un spectacle naturel époustouflant au lever du soleil.
            </span>
        </p>
        <button onClick={handleClick}>{buttonChange()}</button>
    </div>
    
    )
}

export default ReadMore;