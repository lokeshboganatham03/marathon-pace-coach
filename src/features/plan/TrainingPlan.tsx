import { useEffect, useState } from "react";

import { db } from "../../db/database";

import { type TrainingPlan as TrainingType } from "../../types/training";

import ProgressCard from "../../components/ProgressCard";


export default function TrainingPlan() {


  const [plans, setPlans] =
    useState<TrainingType[]>([]);


  const [selectedWeek, setSelectedWeek] =
    useState(1);



  async function load() {

    const data =
      await db.plan.toArray();

    setPlans(data);

  }



  useEffect(() => {

    load();

  }, []);




  async function completeWorkout(id:number) {


    await db.plan.update(
      id,
      {
        completed:true,
        completedDate:
          new Date().toISOString()
      }
    );


    load();

  }





  async function undoWorkout(id:number) {


    await db.plan.update(
      id,
      {
        completed:false,
        completedDate:undefined
      }
    );


    load();

  }




  const completed =
    plans.filter(
      p => p.completed
    ).length;




  const total =
    plans.length;




  const completedDistance =
    plans
      .filter(
        p => p.completed
      )
      .reduce(
        (sum,p)=>sum+p.distance,
        0
      );




  const totalDistance =
    plans.reduce(
      (sum,p)=>sum+p.distance,
      0
    );





  const weeks =
    [
      ...new Set(
        plans.map(
          p=>p.week
        )
      )
    ];





  const weekPlans =
    plans.filter(
      p=>p.week===selectedWeek
    );





  return (

    <div className="p-5">


      <ProgressCard

        completed={completed}

        total={total}

        distanceCompleted={
          completedDistance
        }

        totalDistance={
          totalDistance
        }

      />



      <h1 className="
        text-2xl
        font-bold
        mb-4
      ">

        12 Week Marathon Plan

      </h1>





      <select

        value={selectedWeek}

        onChange={
          (e)=>
            setSelectedWeek(
              Number(e.target.value)
            )
        }

        className="
          border
          rounded
          p-2
          mb-5
        "

      >


        {
          weeks.map(
            week=>(

              <option
                key={week}
                value={week}
              >

                Week {week}

              </option>

            )
          )
        }


      </select>





      {
        weekPlans.map(
          plan=>(


            <div

              key={plan.id}

              className="
                bg-white
                rounded-xl
                shadow
                p-4
                mb-3
              "

            >


              <div className="
                flex
                justify-between
                items-center
              ">



                <div>


                  <h2 className="
                    font-bold
                    text-lg
                  ">

                    {plan.day}

                  </h2>



                  <p>
                    {plan.workout}
                  </p>



                  <p>
                    Distance: {plan.distance} km
                  </p>



                  <p>
                    Pace: {plan.pace}
                  </p>



                  {
                    plan.completedDate &&

                    <p className="
                      text-sm
                      text-gray-500
                    ">

                      Completed:
                      {" "}
                      {
                        new Date(
                          plan.completedDate
                        ).toLocaleDateString()
                      }

                    </p>

                  }


                </div>





                <div>


                  {
                    plan.completed

                    ?

                    (

                      <button

                        onClick={()=>
                          undoWorkout(
                            plan.id!
                          )
                        }

                        className="
                          bg-gray-500
                          text-white
                          px-3
                          py-2
                          rounded
                        "

                      >

                        Undo

                      </button>

                    )


                    :

                    (

                      <button

                        onClick={()=>
                          completeWorkout(
                            plan.id!
                          )
                        }

                        className="
                          bg-blue-500
                          text-white
                          px-3
                          py-2
                          rounded
                        "

                      >

                        Complete

                      </button>

                    )

                  }


                </div>


              </div>


            </div>


          )
        )

      }



    </div>

  );

}