import Link from 'next/link';

const STEPS = [
  {
    n: '01',
    title: 'Browse routes',
    body: 'Explore GPS art routes designed specifically for Manchester streets. Filter by distance, difficulty or activity type.',
  },
  {
    n: '02',
    title: 'Download GPX',
    body: 'Download the route as a GPX file directly to your computer, ready to load onto any Garmin or compatible GPS device.',
  },
  {
    n: '03',
    title: 'Load onto your watch',
    body: 'Connect your Garmin via USB and copy the file to the NewFiles folder. Disconnect and navigate from your watch.',
  },
  {
    n: '04',
    title: 'Run the route',
    body: 'Follow the GPS route — your watch will guide you turn by turn. The route is designed to trace a recognisable shape.',
  },
  {
    n: '05',
    title: 'Reveal the art',
    body: "Sync your Garmin to Strava after finishing. Your activity map will show the GPS art shape you've drawn across the city.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white mb-10 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </Link>

      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">How GPS Art works</h1>
      <p className="text-gray-400 leading-relaxed mb-14">
        GPS art is the practice of tracing a recognisable shape or image by following a specific route. When you sync
        your activity to Strava, the recorded GPS track reveals the artwork on the map. GPS Art MCR provides
        ready-made routes so anyone can create GPS art across Manchester without needing to design their own.
      </p>

      <div className="space-y-8">
        {STEPS.map((step) => (
          <div key={step.n} className="flex gap-5">
            <div className="shrink-0 w-10 h-10 rounded-full bg-[#fc4c02]/10 border border-[#fc4c02]/20 flex items-center justify-center">
              <span className="text-xs font-bold text-[#fc4c02]">{step.n}</span>
            </div>
            <div className="pt-1.5">
              <h2 className="font-semibold text-white mb-1">{step.title}</h2>
              <p className="text-sm text-gray-400 leading-relaxed">{step.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-[#111118] border border-[#1e1e2e] rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-2">Compatible devices</h2>
        <p className="text-sm text-gray-400 mb-3">
          GPX files work with most GPS-capable devices and apps, including:
        </p>
        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
          <li>Garmin watches (Forerunner, Fenix, Venu, Edge series)</li>
          <li>Wahoo ELEMNT cycling computers</li>
          <li>Suunto watches</li>
          <li>Komoot, Strava, and most GPS apps via import</li>
        </ul>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#fc4c02] hover:bg-[#e04400] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          Browse routes
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
