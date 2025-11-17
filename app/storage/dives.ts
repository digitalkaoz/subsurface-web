import FitParser from 'fit-file-parser'
import { getStorage } from './storage-adapter'

export interface Dive {
  id: number
  timestamp: number
  title: string
  location?: string
  duration: number
  data: string
}

export type ParsedDiveData = {
    sessions: any
    records: DiveRecord[]
}

export type DiveRecord = {
    timestamp: string
    elapsed_time: number
    timer_time: number
    distance: number
    absolute_pressure: number
    depth: number
    next_stop_depth: number
    next_stop_time: number
    time_to_surface: number
    altitude: number
    n2_load: number
    heart_rate: number
    temperature: number
    cns_load: number
}

export function getDives(): Dive[] {
  const dives = getStorage().all`SELECT * FROM dives`

  return (dives || []) as Dive[]
}

export function addDive(dive: Omit<Omit<Dive, 'id'>, 'timestamp'>): void {
  console.log('Adding dive:', dive)
  getStorage().run`INSERT INTO dives 
    (timestamp, title, location, duration, data) VALUES 
    (${new Date().getTime()}, ${dive.title}, ${dive.location ?? 'xxx'}, ${dive.duration}, ${dive.data})`
}

export async function parseDiveData(file: File): Promise<object> {
  const parser = new FitParser.default({
    force: true,
    speedUnit: 'km/h',
    lengthUnit: 'm',
    temperatureUnit: 'celsius',
    elapsedRecordField: true,
    mode: 'list',
  })

  const buffer = await file.arrayBuffer()

  return new Promise((resolve, reject) => {
    parser.parse(buffer, (error: Error, data: object) => {
      if (error) {
        reject(error)
      }
      else {
        resolve(data)
      }
    })
  })
}
