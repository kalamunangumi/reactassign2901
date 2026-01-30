export default function HomeDisplay (props) {
console.log("HomeDisplay");
return (
    <div key={"william"}>
        {console.log(props.learners[0])}
        {props.learners.map((learner) => {
            return (
                <div>
                    <p>ID: {learner.ID}</p>
                    <p>Name: {learner.Name}</p>
                    <p>Course: {learner.Course}</p>
                </div>
        )
        })}
        
    </div>
)
};