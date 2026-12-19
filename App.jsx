import { useState } from "react";
export default function App(){
const [show,setshow]=useState([]) // 👈 array instead of one object warna sirf ek hi show hoga ek bar me
const [text,settext]=useState("")
const [error,seterror]=useState("")
function go(){
    const name = text.toLowerCase().trim();
    if (!name) return; //const name = text.toLowerCase().trim(); 
                       //cleans the input (lowercase, no extra spaces), and if (!name) return;
                        //  stops the function early if nothing was typed.

  seterror("");
  fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
    
      .then((data) => {
        // 👇 add the new one at the front, skip it if it's already shown
        setshow((prev) =>
          prev.some((p) => p.id === data.id) ? prev : [data, ...prev]
        );
      })
  .catch((err)=>{
    seterror("Error");
  })
settext("")
}

  return(
    <> 
    <h1 className="pokedex">POKEDEX</h1>
    <input className="input" type="text" value={text} placeholder="Enter Pokemon" onChange={(e)=>settext(e.target.value)} />
    <button className="btn" onClick={go}>Search</button>
    {error && <p className="error">{error}</p> }

      <div className="cards">
        {show.map((p) => (
          <div className="show" key={p.id}>
            <p className="show-name">{p.name}</p>
             <img className="img" src={p.sprites?.front_default} alt={p.name} /> {/*"p.sprites.front_default  // crashes if sprites is missing: "Cannot read properties of undefined"
                                                                                p.sprites?.front_default // returns undefined, page keeps working */}

          </div>
        ))}
      </div>

    </>
  )
}