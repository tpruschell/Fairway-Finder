export default function CourseFinder(){

const courses=[
{name:"Pebble Beach",price:600,difficulty:"Hard"},
{name:"Torrey Pines",price:200,difficulty:"Medium"},
{name:"San Jose Municipal",price:45,difficulty:"Easy"}
]

return(
<div>
<h2>Find Courses</h2>

{courses.map((c,i)=>(
<div key={i} style={{background:"#114f3a",padding:10,marginBottom:10}}>
<h3>{c.name}</h3>
<p>Price: ${c.price}</p>
<p>Difficulty: {c.difficulty}</p>
</div>
))}

</div>
)
}