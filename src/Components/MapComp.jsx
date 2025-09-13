function MapComp() {
    const data = [
  { id: 1, name: "Alice", uni:"NIBM",age: 20 },
  { id: 2, name: "Bob", uni:"OUSL",age: 22 },
  { id: 3, name: "Charlie", uni:"NSBM",age: 21 }
];

  return (

    <div>
       {data.map((value,i)=> (
        <div class="card" key={i}>
            <img class="girl"src="https://static.vecteezy.com/system/resources/previews/004/439/690/non_2x/doodle-girl-character-drawing-vector.jpg" alt="Image is not loaded."/>
            <h1>Hello, I am {value.name} from {value.uni}</h1>
            <p>{value.age}</p>
       </div>
       ))}
       </div>
  )
}


export default MapComp

