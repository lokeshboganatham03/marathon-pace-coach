import { useEffect, useState } from "react";

import { db } from "../../db/database";

import { type Run } from "../../types/run";


export default function RunTracker(){


const [runs,setRuns] =
useState<Run[]>([]);

const [editingId,setEditingId] =
useState<number | null>(null);


const [distance,setDistance] =
useState("");

const [minutes,setMinutes] =
useState("");

const [seconds,setSeconds] =
useState("");

const [heartRate,setHeartRate] =
useState("");

const [shoes,setShoes] =
useState("");

const [notes,setNotes] =
useState("");





async function loadRuns(){

const data =
await db.runs
.orderBy("date")
.reverse()
.toArray();


setRuns(data);

}




useEffect(()=>{

loadRuns();

},[]);



async function deleteRun(id:number){

const confirmDelete =
window.confirm(
"Delete this run?"
);


if(!confirmDelete){
return;
}


await db.runs.delete(id);


loadRuns();

}





async function editRun(run:Run){


setEditingId(run.id!);


setDistance(
String(run.distance)
);


setMinutes(
String(
Math.floor(run.duration / 60)
)
);


setSeconds(
String(
run.duration % 60
)
);


setHeartRate(
run.heartRate
?
String(run.heartRate)
:
""
);


setShoes(
run.shoes || ""
);


setNotes(
run.notes || ""
);


}


function calculatePace(
distance:number,
duration:number
){

const totalMinutes =
duration / 60;


const pace =
totalMinutes / distance;


const min =
Math.floor(pace);


const sec =
Math.round(
(pace-min)*60
);


return `${min}:${sec
.toString()
.padStart(2,"0")}/km`;

}







async function addRun(){


const km =
Number(distance);


const totalSeconds =
(Number(minutes)*60)
+
Number(seconds);



const newRun:Run={

date:
new Date()
.toISOString()
.split("T")[0],


distance:km,


duration:
totalSeconds,


pace:
calculatePace(
km,
totalSeconds
),


heartRate:
heartRate
?
Number(heartRate)
:
undefined,


shoes,


notes

};



await db.runs.add(
newRun
);



setDistance("");

setMinutes("");

setSeconds("");

setHeartRate("");

setShoes("");

setNotes("");



loadRuns();

}







return (

<div className="p-5">


<h1 className="
text-2xl
font-bold
mb-5
">

Run Tracker

</h1>




<div className="
bg-white
rounded-xl
shadow
p-5
mb-5
">


<h2 className="
font-bold
mb-3
">

Add Run

</h2>



<input

placeholder="Distance km"

value={distance}

onChange={
e=>setDistance(e.target.value)
}

className="
border
p-2
rounded
w-full
mb-2
"

/>



<input

placeholder="Minutes"

value={minutes}

onChange={
e=>setMinutes(e.target.value)
}

className="
border
p-2
rounded
w-full
mb-2
"

/>



<input

placeholder="Seconds"

value={seconds}

onChange={
e=>setSeconds(e.target.value)
}

className="
border
p-2
rounded
w-full
mb-2
"

/>



<input

placeholder="Heart Rate"

value={heartRate}

onChange={
e=>setHeartRate(e.target.value)
}

className="
border
p-2
rounded
w-full
mb-2
"

/>



<input

placeholder="Shoes"

value={shoes}

onChange={
e=>setShoes(e.target.value)
}

className="
border
p-2
rounded
w-full
mb-2
"

/>



<textarea

placeholder="Notes"

value={notes}

onChange={
e=>setNotes(e.target.value)
}

className="
border
p-2
rounded
w-full
mb-3
"

/>



<button

onClick={
editingId
?
async()=>{


const km =
Number(distance);


const totalSeconds =
(Number(minutes)*60)
+
Number(seconds);



await db.runs.update(
editingId,
{

distance:km,

duration:
totalSeconds,

pace:
calculatePace(
km,
totalSeconds
),

heartRate:
heartRate
?
Number(heartRate)
:
undefined,

shoes,

notes

}
);


setEditingId(null);

loadRuns();


}

:
addRun
}

className="
bg-blue-600
text-white
px-4
py-2
rounded
"

>

{
editingId
?
"Update Run"
:
"Save Run"
}

</button>


</div>





<h2 className="
text-xl
font-bold
mb-3
">

Run History

</h2>





{
runs.map(
run=>(


<div

key={run.id}

className="
bg-white
rounded-xl
shadow
p-4
mb-3
"

>


<p>
📅 {run.date}
</p>


<p>
🏃 {run.distance} km
</p>


<p>
⏱ {Math.floor(run.duration/60)} min
</p>


<p>
⚡ {run.pace}
<div className="
flex
gap-3
mt-3
">


<button

onClick={()=>
editRun(run)
}

className="
bg-yellow-500
text-white
px-3
py-2
rounded
"

>

Edit

</button>



<button

onClick={()=>
deleteRun(run.id!)
}

className="
bg-red-500
text-white
px-3
py-2
rounded
"

>

Delete

</button>


</div>
</p>



{
run.heartRate &&
<p>
❤️ {run.heartRate} bpm
</p>
}



{
run.shoes &&
<p>
👟 {run.shoes}
</p>
}



{
run.notes &&
<p>
📝 {run.notes}
</p>
}


</div>


)

)

}



</div>

)

}