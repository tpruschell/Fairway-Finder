import { useState } from "react";
import Scorecard from "./components/Scorecard.jsx";
import CourseFinder from "./components/CourseFinder.jsx";
import Marketplace from "./components/Marketplace.jsx";
import Friends from "./components/Friends.jsx";

export default function App(){

const [page,setPage] = useState("home")

return (
<div style={{fontFamily:"Arial",background:"#0b3d2e",color:"white",minHeight:"100vh",padding:"20px"}}>

<h1>⛳ Fairway Finder</h1>

<div style={{marginBottom:20}}>
<button onClick={()=>setPage("home")}>Home</button>
<button onClick={()=>setPage("round")}>Start Round</button>
<button onClick={()=>setPage("courses")}>Find Courses</button>
<button onClick={()=>setPage("market")}>Marketplace</button>
<button onClick={()=>setPage("friends")}>Friends</button>
</div>

{page==="home" && <Home/>}
{page==="round" && <Scorecard/>}
{page==="courses" && <CourseFinder/>}
{page==="market" && <Marketplace/>}
{page==="friends" && <Friends/>}

</div>
)
}

function Home(){
return(
<div>
<h2>The All‑in‑One Golf Platform</h2>
<p>Track rounds, gamble with friends, discover courses, and buy golf gear.</p>
</div>
)
}