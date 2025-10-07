import {
  Circle,
  MapContainer,
  Polyline,
  Rectangle,
  TileLayer,
} from 'react-leaflet';
import { Box, Card, CardContent, CardHeader } from '@mui/material';
import { gpx } from '@tmcw/togeojson';
import { useEffect, useState } from 'react';

const tourIds = [
  '2612491677',
  '2607194577',
  '2599708593',
  '2597236745',
  '2592366185',
  '2589079369',
  '2588055950',
  '2586937237',
  '2585317984',
  '2584560959',
  '2580652149',
  '2576784484',
  '2571694631',
  '2571254494',
  '2569304334',
  '2559627843',
  '2557908403',
  '2557074292',
  '2553145530',
  '2552366499',
  '2552277908',
  '2542369330',
  '2540577539',
  '2539172825',
  '2535725501',
  '2530357187',
  '2510326718',
  '2503331799',
  '2495903740',
  '2482311025',
  '2478441951',
  '2466240673',
  '2466089154',
  '2460676357',
  '2415996243',
  '2413166446',
  '2376801283',
  '2320523799',
  '2284572300',
  '2264015191',
  '2256278125',
  '2256093837',
  '2248303421',
  '2235801099',
  '2227607476',
  '2210040128',
  '2210052862',
  '2133403419',
  '2067639735',
  '1974318911',
  '1913987425',
  '1871748574',
  '1865932623',
  '1862113138',
  '1758926766',
  '1756730230',
  '1725656354',
  '1662806708',
  '1612997360',
  '1608551214',
  '1595280727',
  '1595095595',
  '1594339149',
  '1594192157',
  '1575442680',
  '1567565931',
  '1515355624',
  '1473010026',
  '1464438758',
  '1464367190',
  '1464327754',
  '1409306985',
  '1332560335',
  '1314610083',
  '1314564306',
  '1300996598',
  '1298490311',
  '1296252506',
  '1291580530',
  '1279704332',
  '1277474865',
  '1270951582',
  '1250723863',
  '1250628707',
  '1234055206',
  '1222036987',
  '1220043615',
  '1215312530',
  '1208770343',
  '1208352122',
  '1163850184',
  '1152320283',
  '1100021950',
  '1099900446',
  '1099492011',
  '1007320710',
  '979122732',
  '968633466',
  '963908011',
  '963030811',
  '958573379',
  '955630297',
  '953691278',
  '947599451',
  '947543821',
  '947268637',
  '943143488',
  '927898919',
  '913703328',
  '906582427',
  '906475777',
  '906282040',
  '906097846',
  '880585119',
  '880518638',
  '877511470',
  '877491114',
  '876493594',
  '876009049',
  '864524394',
  '864471504',
  '864246755',
  '858662817',
  '857459062',
  '852358946',
  '849010556',
  '847960209',
  '847052322',
  '844491993',
  '833521880',
  '833277548',
  '806654815',
  '806617888',
  '806596467',
  '802679310',
  '802441080',
  '798968726',
  '798902509',
  '798902502',
  '794188092',
  '794119405',
  '793868123',
  '770698471',
  '755714768',
  '755642841',
  '755355393',
  '514163809',
  '498926726',
  '498732057',
  '453798021',
  '391494571',
  '391315310',
  '207571095',
  '95518136',
  '94041831',
  '67448364',
  '48497437',
  '48433100',
  '48257964',
  '47834614',
  '47729985',
  '47683984',
  '47656204',
  '47032206',
  '46972343',
  '45962048',
  '45909566',
  '45372806',
  '45235064',
  '29037502',
  '18600775',
  '18383814',
  '17439448',
  '15490269',
  '15449506',
  '14845472',
  '14835523',
  '10330008',
  '10320006',
  '6127342',
  '6074376',
];

interface Track {
  id: string;
  coords: [number, number][];
}

export default function Map() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [revealed, setRevealed] = useState<[number, number][]>([]);

  // for each tourId, fetch the gpx file from komoot and add it to tracks
  // e.g. https://www.komoot.com/de-de/tour/2612491677.gpx
  // but limit to first 5 for now
  useEffect(() => {
    tourIds.slice(0, 2).forEach((id) => {
      fetch(`https://www.komoot.com/tour/${id}/download`)
        .then((res) => res.text())
        .then((text) => {
          const xml = new DOMParser().parseFromString(text, 'application/xml');
          const geojson = gpx(xml); // Convert GPX → GeoJSON
          // Extract line coordinates from GeoJSON
          const coords = geojson.features
            .filter((f) => f.geometry.type === 'LineString')
            .flatMap((f) =>
              (f.geometry as GeoJSON.LineString).coordinates.map(
                ([lon, lat]) => [lat, lon] as [number, number]
              )
            );
          const newTrack = { id, coords };
          setTracks((prev) => [...prev, newTrack]);
        });
    });
  }, []);

  // Handle file input change

  function handleFiles(files: FileList | null) {
    if (!files) return;

    [...files].forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const text = reader.result as string;
        const xml = new DOMParser().parseFromString(text, 'application/xml');
        const geojson = gpx(xml); // Convert GPX → GeoJSON

        // Extract line coordinates from GeoJSON
        const coords = geojson.features
          .filter((f) => f.geometry.type === 'LineString')
          .flatMap((f) =>
            (f.geometry as GeoJSON.LineString).coordinates.map(
              ([lon, lat]) => [lat, lon] as [number, number]
            )
          );

        const newTrack = { id: file.name, coords };
        setTracks((prev) => [...prev, newTrack]);
      };
      reader.readAsText(file);
    });
  }

  const reveal = () => {
    // Gather all coordinates from all tracks
    const allPoints = tracks.flatMap((t) => t.coords);
    setRevealed(allPoints);
  };
  return (
    <>
      <Box position="absolute" left={0} right={0} top={0} bottom={0} zIndex={0}>
        <MapContainer
          center={[51, 7]}
          zoom={6}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />

          {/* Base fog (dark overlay rectangle over the world) */}
          <Rectangle
            bounds={[
              [-90, -180],
              [90, 180],
            ]}
            pathOptions={{
              color: 'black',
              fillColor: 'black',
              fillOpacity: 0.2,
              stroke: false,
            }}
          />

          {/* Revealed circles */}
          {revealed.map((pos, idx) => (
            <Circle
              key={idx}
              center={pos}
              radius={5000} // 5 km reveal radius
              pathOptions={{
                color: 'transparent',
                fillColor: 'rgba(0,0,0,0)',
                fillOpacity: 1,
              }}
            />
          ))}

          {/* GPX Tracks */}
          {tracks.map((t) => (
            <Polyline
              key={t.id}
              positions={t.coords}
              color="rgba(255,0,0,0.1)"
              weight={20}
            />
          ))}
        </MapContainer>
      </Box>

      <Box position="absolute" left={0} bottom={0} m={1} zIndex={100}>
        <Card>
          <CardHeader title="Hallo" />
          <CardContent>
            <input
              type="file"
              accept=".gpx"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
            />
            <button onClick={reveal} disabled={tracks.length === 0}>
              Reveal Fog
            </button>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
