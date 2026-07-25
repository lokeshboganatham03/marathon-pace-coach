import { db } from "../../db/database";
import { marathonPlan } from "../../data/marathonPlan";

let loadPromise: Promise<void> | null = null;

export function loadPlan() {

  // Prevent duplicate loading (React StrictMode protection)
  if (loadPromise) {
    console.log("Plan load already running");
    return loadPromise;
  }


  loadPromise = (async () => {

    console.log("Checking marathon plan1...");


    const count = await db.plan.count();


    if (count !== marathonPlan.length) {

      console.log("Refreshing plan...");


      await db.plan.clear();


      await db.plan.bulkAdd(
        marathonPlan
      );


      console.log(
        "Training records loaded:",
        await db.plan.count()
      );


    } else {

      console.log(
        "Plan already exists:",
        count
      );

    }


  })();


  return loadPromise;
}