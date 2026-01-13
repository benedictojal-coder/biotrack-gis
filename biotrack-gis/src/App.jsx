import React, { useState, useEffect } from 'react';
import Map from './Map';
import Sidebar from './Sidebar';

function App() {
  const [insectData, setInsectData] = useState(null);
  const [selectedInsects, setSelectedInsects] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/traps')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then((data) => {
        setInsectData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching trap data:', error);
        setLoading(false);
      });
  }, []);

  const totalInsects = insectData?.features?.reduce(
    (acc, feature) => acc + feature.properties.count, 0
  ) || 0;

  const totalSites = insectData?.features?.length || 0;

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-900 text-white">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-xl font-mono tracking-widest">INITIALIZING BIOTRACK GIS...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-slate-900 overflow-hidden font-sans">
      <div className="flex-1 relative">
        <div className="absolute top-4 left-14 z-[1000] bg-slate-900/80 backdrop-blur-md p-4 rounded-lg border border-slate-700 shadow-2xl">
          <h1 className="text-white text-xl font-bold tracking-tight">
            BioTrack <span className="text-blue-400">Africa</span>
          </h1>
          <div className="flex gap-4 mt-2">
            <div className="text-xs">
              <span className="text-slate-400 uppercase block">Total Monitored</span>
              <span className="text-blue-400 font-bold text-lg">{totalInsects.toLocaleString()}</span>
            </div>
            <div className="text-xs border-l border-slate-700 pl-4">
              <span className="text-slate-400 uppercase block">Active Sites</span>
              <span className="text-green-400 font-bold text-lg">{totalSites}</span>
            </div>
          </div>
        </div>

        <Map data={insectData} onMarkerClick={setSelectedInsects} />
      </div>

      <Sidebar selectedInsects={selectedInsects} />
    </div>
  );
}

export default App;