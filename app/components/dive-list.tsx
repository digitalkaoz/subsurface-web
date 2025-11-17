import {type DiveRecord, getDives, type ParsedDiveData} from "../storage/dives.ts";
import {DiveChart} from '../assets/dive-chart.tsx'

export default function DiveList() {
    const dives = getDives()

    return (
        <div class="dive-list card">
            {dives.map(dive => {
                let records: DiveRecord[] = []
                try {
                  const data: ParsedDiveData = JSON.parse(dive.data)
                  records = data.records || []
                } catch (e) {}
                return (
                  <div key={dive.id}>
                    <h3>{dive.title}</h3>
                    <p>Location: {dive.location}</p>
                    <p>Duration: {dive.duration} seconds</p>
                    <p>Timestamp: {new Date(dive.timestamp).toLocaleString()}</p>
                    {records.length > 0 && (
                      <DiveChart records={records} />
                    )}
                  </div>
                )
            })}
        </div>
    )
}
