import './App.css';
import api from '../api/fake-api.js';
import { useEffect, useState } from 'react';
import highIcon from '../assets/alarm-high.svg';
import mediumIcon from '../assets/alarm-medium.svg';
import lowIcon from '../assets/alarm-low.svg';

interface LocationItem {
  id: string;
  name: string;
}

interface IncidentsItem {
  name: string;
  id: number;
  datetime: string;
  priority: number;
  locationId: string;
}

const ALL_INCIDENTS_ID = 'airport';

const App = () => {
  const [incidents, setIncidents] = useState<IncidentsItem[]>([]);
  const [locationMap, setLocationMap] = useState<Map<string, string>>(
    new Map()
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      api.getLocations(),
      api.getIncidentsByLocationId(ALL_INCIDENTS_ID),
    ])
      .then(([locationsData, incidentsData]) => {
        const newMap = new Map<string, string>();
        locationsData.forEach((loc: LocationItem) => {
          newMap.set(loc.id, loc.name);
        });
        setLocationMap(newMap);

        const uniqueIncidentsMap = new Map<number, IncidentsItem>();
        incidentsData.forEach((incident: IncidentsItem) => {
          uniqueIncidentsMap.set(incident.id, incident);
        });
        const uniqueIncidents = Array.from(uniqueIncidentsMap.values());
        uniqueIncidents.sort((a, b) => {
          if (a.priority !== b.priority) {
            return a.priority - b.priority;
          }
          return (
            new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
          );
        });
        setIncidents(uniqueIncidents);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setError('Failed to load data. Please try again later.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (error) {
    return <h1>{error}</h1>;
  }

  return (
    <>
      {loading ? (
        <h1>loading...</h1>
      ) : (
        <>
          <h3>Incidents</h3>
          <table className='table-view'>
            <colgroup>
              <col style={{ width: 48 }} />
              <col style={{ width: '28%' }} />
              <col style={{ width: '29%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '19%' }} />
            </colgroup>
            <thead>
              <tr>
                <th></th>
                <th>Incident Name</th>
                <th>Date and Time</th>
                <th>Priority</th>
                <th>Location Name</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident) => (
                <tr key={incident.id}>
                  <td>
                    <img
                      src={getPriorityIcon(incident.priority) || ''}
                      alt='priority icon'
                    />
                  </td>
                  <td>{incident.name}</td>
                  <td>{formatDate(incident.datetime)}</td>
                  <td>{getPriorityString(incident.priority)}</td>
                  <td>
                    {locationMap.get(incident.locationId) ||
                      incident.locationId}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className='list-view'>
            {incidents.map((incident) => (
              <li key={incident.id} style={{ marginBottom: '12px' }}>
                <table>
                  <tbody>
                    <tr>
                      <td>
                        <img
                          src={getPriorityIcon(incident.priority) || ''}
                          alt='priority'
                          width={20}
                          height={20}
                          style={{ verticalAlign: 'middle', marginRight: 6 }}
                        />
                      </td>
                      <td>{incident.name}</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>{formatDate(incident.datetime)}</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>{getPriorityString(incident.priority)}</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        {locationMap.get(incident.locationId) ||
                          incident.locationId}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

const getPriorityIcon = (priority: number) => {
  switch (priority) {
    case 1:
      return highIcon;
    case 2:
      return mediumIcon;
    case 3:
      return lowIcon;
    default:
      return null;
  }
};

const getPriorityString = (priority: number) => {
  switch (priority) {
    case 1:
      return 'High';
    case 2:
      return 'Medium';
    case 3:
      return 'Low';
    default:
      return 'Unknown';
  }
};

export default App;
