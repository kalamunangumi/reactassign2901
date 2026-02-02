import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HomeDisplay (props) {

return (
<> 
    <div>
        <p>{props.navbarLinks.Home}</p>
        <p>{props.navbarLinks.About}</p>
        <p>{props.navbarLinks.Contact}</p> 
    </div>
    <div>
        {console.log(props.learners[0])}
        {props.learners.map((learner) => {
            return (
                <div key={learner.ID}>
                    <p>ID: {learner.ID}</p>
                    <p>Name: {learner.Name}</p>
                    <p>Course: {learner.Course}</p>
                </div>
        )
        })}
    </div>
    <div>
        <Footer Message = {props.footerMessage}/>
    </div>
</>
)
};