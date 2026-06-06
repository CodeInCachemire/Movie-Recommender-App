import "../css/About.css"
import ReactMarkdown from 'react-markdown'
import Readme from "../assets/Readme.md?raw"

function About(){
    return(
        <div className="about">
            <ReactMarkdown>{Readme}</ReactMarkdown>
        </div>
    );
}

export default About
