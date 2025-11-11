import { getStorage } from './storage-adapter';
import FitParser from "fit-file-parser";

export type Dive = {
    id: number;
    timestamp: number;
    title: string;
    location?: string;
    duration: number;
    data: string;
}

export function getDives(): Dive[] {
    const dives = getStorage().all`SELECT * FROM dives`;

    return (dives || []) as Dive[];
}

export function addDive(dive: Omit<Omit<Dive, 'id'>, 'timestamp'>): void {
    console.log('Adding dive:', dive);
    getStorage().run`INSERT INTO dives 
    (timestamp, title, location, duration, data) VALUES 
    (${new Date().getTime()}, ${dive.title}, ${dive.location ?? 'xxx'}, ${dive.duration}, ${dive.data})`
}

export async function parseDiveData(file: File): Promise<Object> {
    const parser = new FitParser.default({
          force: true,
          speedUnit: "km/h",
          lengthUnit: "m",
          temperatureUnit: "celsius",
          elapsedRecordField: true,
          mode: "list",
    });

    const buffer = await file.arrayBuffer();

    return new Promise((resolve, reject) => {
      parser.parse(buffer, (error: Error, data: Object) => {
        if (error) {
            reject(error);
        } else {
            resolve(data);
        }
      });
    });
}