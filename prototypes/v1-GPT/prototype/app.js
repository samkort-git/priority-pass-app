// Priority Pass × Taxi – Prototype (React via CDN)
const { useState, useMemo } = React;

function minutes(n){ return n * 60 * 1000; }
function hours(n){ return minutes(n*60); }

// --- Mock Data / Adapters ---
const LoungeByAirport = {
  "LHR": { name: "Club Aspire Lounge", terminal: "T3", walkMins: 8 },
  "DXB": { name: "Marhaba Lounge", terminal: "T3", walkMins: 10 },
  "ATH": { name: "Goldair Handling Lounge", terminal: "Main", walkMins: 6 }
};

function mockTaxiDriverEtaMins(){ return 6 + Math.floor(Math.random()*8); } // 6–13 mins
function mockRoadEtaMins(){ return 35 + Math.floor(Math.random()*20); } // 35–54 mins

function computePickupRecommendation({ flightType, depDateTime, airportCode }){
  // Simple heuristic buffers
  const buffer = flightType === "International" ? 120 : 60; // minutes before departure at airport
  const driverEta = mockTaxiDriverEtaMins();
  const roadEta = mockRoadEtaMins();
  const now = new Date();

  const dep = new Date(depDateTime);
  const targetAtAirport = new Date(dep.getTime() - minutes(buffer));

  const totalToCurbside = driverEta + roadEta;
  const pickupTime = new Date(targetAtAirport.getTime() - minutes(totalToCurbside));

  const lounge = LoungeByAirport[airportCode] || null;
  const canUseLounge = lounge && (targetAtAirport.getTime() - now.getTime() > minutes(30)); // crude

  return {
    driverEta,
    roadEta,
    pickupTime,
    targetAtAirport,
    lounge,
    canUseLounge
  };
}

function fmt(dt){
  return dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function Stat({label, value}){
  return (
    <div className="flex flex-col p-4 rounded-2xl shadow bg-white">
      <span className="text-xs uppercase tracking-wide text-slate-500">{label}</span>
      <span className="text-2xl font-semibold">{value}</span>
    </div>
  );
}

function InventorySharing(){
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="p-4 rounded-2xl bg-white shadow">
        <h3 className="text-lg font-semibold mb-2">In Taxi App</h3>
        <p className="text-sm text-slate-600 mb-3">
          Surface <span className="font-medium">Priority Pass</span> content for the departing airport.
        </p>
        <div className="border rounded-xl p-3">
          <div className="font-medium">Priority Pass Widget</div>
          <ul className="list-disc ml-6 text-sm">
            <li>Lounge access card (deeplink to PP)</li>
            <li>Guest policy and opening hours</li>
            <li>Fast‑track or voucher offers (if available)</li>
          </ul>
        </div>
      </div>
      <div className="p-4 rounded-2xl bg-white shadow">
        <h3 className="text-lg font-semibold mb-2">In Priority Pass App</h3>
        <p className="text-sm text-slate-600 mb-3">
          Embed <span className="font-medium">Taxi</span> booking with live driver ETA.
        </p>
        <div className="border rounded-xl p-3">
          <div className="font-medium">Taxi Booking Widget</div>
          <ul className="list-disc ml-6 text-sm">
            <li>Preferred pickup (home/work/last)</li>
            <li>Vehicle class selector</li>
            <li>Live driver tracking (deeplink)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function App(){
  const [airportCode, setAirportCode] = useState("LHR");
  const [flightType, setFlightType] = useState("International");
  const [depDateTime, setDepDateTime] = useState(() => {
    // default to 3 hours from now
    const dt = new Date(Date.now() + hours(3));
    return dt.toISOString().slice(0,16);
  });

  const result = useMemo(() => computePickupRecommendation({ flightType, depDateTime, airportCode }), [flightType, depDateTime, airportCode]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">Priority Pass × Taxi — Airport Journey</h1>
        <div className="text-sm text-slate-500">MVP Prototype</div>
      </header>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl shadow bg-white">
          <h2 className="font-semibold mb-3">Flight</h2>
          <label className="block text-sm mb-1">Airport Code</label>
          <input className="w-full border rounded-xl p-2 mb-3" value={airportCode} onChange={e=>setAirportCode(e.target.value.toUpperCase())} placeholder="e.g., LHR" />
          <label className="block text-sm mb-1">Flight Type</label>
          <select className="w-full border rounded-xl p-2 mb-3" value={flightType} onChange={e=>setFlightType(e.target.value)}>
            <option>International</option>
            <option>Domestic</option>
          </select>
          <label className="block text-sm mb-1">Departure (local)</label>
          <input type="datetime-local" className="w-full border rounded-xl p-2" value={depDateTime} onChange={e=>setDepDateTime(e.target.value)} />
        </div>

        <div className="md:col-span-2 p-4 rounded-2xl shadow bg-white">
          <h2 className="font-semibold mb-3">Plan</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            <Stat label="Driver ETA" value={`${result.driverEta} mins`}/>
            <Stat label="Road ETA" value={`${result.roadEta} mins`}/>
            <Stat label="Arrive At Airport" value={fmt(result.targetAtAirport)} />
          </div>
          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            <Stat label="Recommended Pickup" value={fmt(result.pickupTime)} />
            <Stat label="Buffer Policy" value={flightType === "International" ? "2h before dep" : "1h before dep"} />
          </div>
          <div className="mt-4 p-3 rounded-xl bg-slate-50 border">
            <div className="font-medium">Timeline</div>
            <ol className="list-decimal ml-6 text-sm mt-1 space-y-1">
              <li>Driver arrives in ~{result.driverEta} mins</li>
              <li>Drive to airport ~{result.roadEta} mins</li>
              <li>Arrive at airport by <span className="font-medium">{fmt(result.targetAtAirport)}</span></li>
              <li>Departure at <span className="font-medium">{fmt(new Date(depDateTime))}</span></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 p-4 rounded-2xl shadow bg-white">
          <h2 className="font-semibold mb-3">Lounge & Offers</h2>
          {result.lounge ? (
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-semibold">{result.lounge.name}</div>
                <div className="text-sm text-slate-600">Terminal: {result.lounge.terminal} • ~{result.lounge.walkMins} min walk</div>
                {result.canUseLounge ? (
                  <div className="mt-2 text-sm">You have time to enjoy the lounge before boarding.</div>
                ) : (
                  <div className="mt-2 text-sm text-amber-700">Time is tight—head straight to security.</div>
                )}
              </div>
              <button className="px-4 py-2 rounded-xl bg-black text-white">View in Priority Pass</button>
            </div>
          ) : (
            <div className="text-sm text-slate-600">No known lounge for <span className="font-mono">{airportCode}</span> in this demo.</div>
          )}
        </div>
        <div className="p-4 rounded-2xl shadow bg-white">
          <h2 className="font-semibold mb-3">Taxi Booking</h2>
          <div className="text-sm text-slate-600 mb-3">Book a ride timed to arrive at <span className="font-medium">{fmt(result.pickupTime)}</span>.</div>
          <button className="w-full px-4 py-2 rounded-xl bg-indigo-600 text-white">Book Taxi (Deeplink)</button>
          <div className="mt-3 text-xs text-slate-500">In production this would call the Taxi API or open a deep link with signed params.</div>
        </div>
      </section>

      <section className="p-4 rounded-2xl shadow bg-white">
        <h2 className="font-semibold mb-3">Inventory Sharing</h2>
        <InventorySharing/>
      </section>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
