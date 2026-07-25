import Dexie, { type Table } from "dexie";

import { type TrainingPlan } from "../types/training";
import { type Run } from "../types/run";


export class MarathonDatabase extends Dexie {


  plan!: Table<TrainingPlan, number>;

  runs!: Table<Run, number>;



  constructor(){

    super("MarathonPaceDatabase");



    this.version(12).stores({

      plan:
      "++id, week, day, completed",


      runs:
      "++id, date"

    });


  }

}



export const db =
new MarathonDatabase();