import { useEffect, useState } from "react";

import { db } from "../../db/database";

import { type Run } from "../../types/run";


export default function Analytics(){


const [runs,setRuns] =
useState<Run[]>([]);



useEffect(()=>{


async function load(){

const data =
await db.runs.toArray();


setRuns(data);

}


load();


},[]);





const totalRuns =
runs.length;




const totalDistance =
runs.reduce(
(sum,run)=>sum+run.distance,
0
);





const longestRun =
runs.length > 0
?
Math.max(
...runs.map(
run=>run.distance
)
)
:
0;





const averagePace = () => {


if(runs.length===0)
return "-";


const totalSeconds =
runs.reduce(
(sum,run)=>
sum+run.duration,
0
);



const paceSeconds =
totalSeconds /
totalDistance;



const min =
Math.floor(
paceSeconds/60
);



const sec =
Math.round(
paceSeconds%60
);



return `${min}:${sec
.toString()
.padStart(2,"0")}/km`;

};







function marathonPrediction(){


const halfRun =
runs.find(
run=>
run.distance>=20 &&
run.distance<=22
);



if(!halfRun)
return "Need a half marathon run";



const marathonSeconds =
halfRun.duration *
2.1;



const hours =
Math.floor(
marathonSeconds/3600
);



const minutes =
Math.floor(
(
marathonSeconds%3600
)/60
);



return `${hours}h ${minutes}m`;

}








return (

<div className="p-5">


<h1 className="
text-2xl
font-bold
mb-5
">

Running Analytics

</h1>





<div className="
grid
grid-cols-2
gap-3
mb-5
">



<div className="
bg-white
shadow
rounded-xl
p-4
">

<p>
Total Runs
</p>

<h2 className="
text-2xl
font-bold
">

{totalRuns}

</h2>

</div>





<div className="
bg-white
shadow
rounded-xl
p-4
">

<p>
Total Distance
</p>

<h2 className="
text-2xl
font-bold
">

{totalDistance.toFixed(1)}
km

</h2>

</div>





<div className="
bg-white
shadow
rounded-xl
p-4
">

<p>
Average Pace
</p>

<h2 className="
text-2xl
font-bold
">

{averagePace()}

</h2>

</div>





<div className="
bg-white
shadow
rounded-xl
p-4
">

<p>
Longest Run
</p>

<h2 className="
text-2xl
font-bold
">

{longestRun}
km

</h2>

</div>



</div>






<div className="
bg-white
shadow
rounded-xl
p-5
mb-5
">


<h2 className="
font-bold
text-lg
mb-3
">

Marathon Prediction

</h2>


<p>

Based on your longest race effort:

</p>


<h2 className="
text-2xl
font-bold
mt-2
">

{marathonPrediction()}

</h2>


</div>








<div className="
bg-white
shadow
rounded-xl
p-5
">


<h2 className="
font-bold
text-lg
mb-3
">

Recent Runs

</h2>



{

runs
.slice()
.reverse()
.slice(0,5)
.map(
run=>(


<div

key={run.id}

className="
border-b
py-3
"

>

<p>
📅 {run.date}
</p>


<p>
🏃 {run.distance} km
</p>


<p>
⚡ {run.pace}
</p>


</div>


)

)

}



</div>





</div>

)

}