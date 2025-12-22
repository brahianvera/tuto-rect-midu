import { useState } from "react"

function JobCard({title,company,location,description}) {
    const [
    isApplied,
    setIsApplied
    ] = useState(false);

    console.log("Hello how are you");

    function handleClick(){
    setIsApplied(!isApplied);
    }

    const text = isApplied ? 'Aplicado':'Aplicar';
    const buttonClass = isApplied ? 'is-applied' : '';
    const isAppliedText = isApplied ? 'Sí' : 'No';

    return(
    <article
        className="job-listing-card"
    >
        <div>
        <h3>{title}</h3>
        <small>{company} - {location} - ¿He aplicado? {isAppliedText}</small>
        <p>{description}</p>
        </div>
        <button
        className={buttonClass}
        onClick={handleClick}
        >
        {text}
        </button>
    </article>
    )
}

export default JobCard