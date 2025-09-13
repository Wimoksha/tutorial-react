function Card(props){

    return (
    <div>
        <div class="card">
            <img class="girl"src="https://static.vecteezy.com/system/resources/previews/004/439/690/non_2x/doodle-girl-character-drawing-vector.jpg" alt="Image is not loaded."/>
            <h1>Hello, I am {props.name} from {props.uni}</h1>
            <p>{props.para}</p>
        </div>
    </div>
    );
}
export default Card;