import React from 'react';

const Sidebar = ({ selectedInsects }) => {
  return (
    <div className="w-80 bg-slate-800 p-6 text-white shadow-xl overflow-y-auto border-l border-slate-700 h-full">
      <h2 className="text-2xl font-bold mb-4 border-b border-slate-600 pb-2 text-blue-400">
        Trap Details
      </h2>
      
      {!selectedInsects ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <p className="text-slate-400 italic">
            Select a trap site on the map to view entomological data.
          </p>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
            <label className="text-xs text-blue-400 uppercase font-bold tracking-wider">Species</label>
            <p className="text-xl font-semibold mt-1">{selectedInsects.species}</p>
          </div>
          
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
            <label className="text-xs text-green-400 uppercase font-bold tracking-wider">Observation Count</label>
            <p className="text-4xl font-mono font-bold text-green-500 mt-1">
              {selectedInsects.count}
            </p>
          </div>

          <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
            <label className="text-xs text-purple-400 uppercase font-bold tracking-wider">Location Name</label>
            <p className="text-lg mt-1">{selectedInsects.location}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;