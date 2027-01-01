import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { WebFrame } from '~/components/WebFrame';
import { type HomelabStatus, parseReadings } from '~/utils/homelabStatus';

// A real reading from January 1, 2027, shown by the dev server.
const SAVED_STATUS: HomelabStatus = {
  denialUptimeDays: 2.6,
  denialCpuPercent: 5,
  angerTempC: 45,
  bargainingMemoryPercent: 87.8,
  monteroStoragePercent: 53,
  updatedAt: 0,
};

const STALE_AFTER_MINUTES = 15;

type Connection =
  | { state: 'loading' }
  | { state: 'failed' }
  | { state: 'loaded'; status: HomelabStatus; minutesAgo: number };

async function loadStatus(signal: AbortSignal): Promise<Connection> {
  // The dev server doesn't run the Cloudflare function.
  if (import.meta.env.DEV) {
    return { state: 'loaded', status: SAVED_STATUS, minutesAgo: 0 };
  }
  const response = await fetch('/api/homelab', { signal });
  if (!response.ok) return { state: 'failed' };
  const data = (await response.json()) as { updatedAt?: unknown } | null;
  const readings = parseReadings(data);
  if (!readings || typeof data?.updatedAt !== 'number') {
    return { state: 'failed' };
  }
  const minutesAgo = Math.max(
    0,
    Math.floor((Date.now() - data.updatedAt) / 60000),
  );
  return {
    state: 'loaded',
    status: { ...readings, updatedAt: data.updatedAt },
    minutesAgo,
  };
}

function formatAgo(minutes: number) {
  const plural = (count: number, unit: string) =>
    `${count} ${unit}${count === 1 ? '' : 's'} ago`;
  if (minutes < 1) return 'just now';
  if (minutes < 60) return plural(minutes, 'minute');
  if (minutes < 60 * 24) return plural(Math.floor(minutes / 60), 'hour');
  return plural(Math.floor(minutes / (60 * 24)), 'day');
}

function angerMood(temp: number) {
  if (temp < 55) return 'Fine. For now.';
  if (temp < 70) return 'Who turned up the heat?';
  return 'I AM CALM.';
}

function bargainingMood(memory: number) {
  if (memory < 60) return 'Plenty of room. Add something.';
  if (memory < 85) return 'Just one more container.';
  return 'Just one more stick of RAM.';
}

function monteroMood(storage: number) {
  if (storage < 80) return 'Just one more drive.';
  return 'We need to talk about your files.';
}

interface Server {
  name: string;
  job: string;
  value: number | null;
  face: string;
  mood: string;
  reading: string;
  hasBar?: boolean;
  offlineFace: string;
  offlineMood: string;
}

function getServers(status: HomelabStatus | null): Server[] {
  const cpu = status?.denialCpuPercent ?? null;
  const temp = status?.angerTempC ?? null;
  const memory = status?.bargainingMemoryPercent ?? null;
  const storage = status?.monteroStoragePercent ?? null;
  return [
    {
      name: 'Denial',
      job: 'Caddy, infrastructure',
      value: cpu ?? status?.denialUptimeDays ?? null,
      face: ':-)',
      mood: 'Everything is fine.',
      reading: cpu === null ? 'ONLINE' : `${Math.round(cpu)}% CPU`,
      hasBar: cpu !== null,
      offlineFace: ':-)',
      offlineMood: 'Nothing is wrong. Stop asking.',
    },
    {
      name: 'Anger',
      job: 'Jellyfin, Immich',
      value: temp,
      face: '>:-(',
      mood: angerMood(temp ?? 0),
      reading: `${Math.round(temp ?? 0)}°C`,
      hasBar: true,
      offlineFace: ':-X',
      offlineMood: 'Too mad to talk.',
    },
    {
      name: 'Bargaining',
      job: 'Docker, game servers',
      value: memory,
      face: ':-/',
      mood: bargainingMood(memory ?? 0),
      reading: `${Math.round(memory ?? 0)}% RAM`,
      hasBar: true,
      offlineFace: ':-(',
      offlineMood: 'If I come back, can we get more RAM?',
    },
    {
      name: 'Montero',
      job: 'TrueNAS',
      value: storage,
      face: 'B-)',
      mood: monteroMood(storage ?? 0),
      reading: `${Math.round(storage ?? 0)}% full`,
      hasBar: true,
      offlineFace: '|-)',
      offlineMood: 'Spun down.',
    },
  ];
}

function Bar({ percent }: { percent: number }) {
  const filled = Math.min(Math.max(Math.round(percent / 10), 0), 10);
  return (
    <span aria-hidden="true">
      [{'#'.repeat(filled)}
      {'-'.repeat(10 - filled)}]{' '}
    </span>
  );
}

const CELL = 'border border-[#eee] px-2 py-1 [border-style:inset]';
const WIDE_CELL = `${CELL} hidden sm:table-cell`;
const RULE =
  'my-3 border-0 border-t-2 border-b-2 border-t-[#808080] border-b-white';

export default function HomelabWindow({
  className = 'my-10',
  linkToPost = false,
}: {
  className?: string;
  linkToPost?: boolean;
}) {
  const [connection, setConnection] = useState<Connection>({
    state: 'loading',
  });
  const [isUnplugged, setIsUnplugged] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    loadStatus(controller.signal)
      .then(setConnection)
      .catch(() => {
        if (!controller.signal.aborted) setConnection({ state: 'failed' });
      });
    return () => controller.abort();
  }, []);

  const isLoading = connection.state === 'loading';
  const status = connection.state === 'loaded' ? connection.status : null;
  const isReachable =
    connection.state === 'loaded' &&
    connection.minutesAgo < STALE_AFTER_MINUTES;
  const isOnline = isReachable && !isUnplugged;
  const uptimeDays = status?.denialUptimeDays ?? null;
  const uptime = String(Math.floor(uptimeDays ?? 0)).padStart(6, '0');

  let heading = '* Homelab is offline *';
  let subheading = 'Please try again later. Or call someone.';
  if (isLoading) {
    heading = '* Dialing up... *';
    subheading = 'Please do not pick up the phone.';
  } else if (isOnline) {
    heading = '* Welcome to my Homelab *';
    subheading = 'The Five Stages of Grief Cluster';
  }

  let footer = 'Last seen: unknown.';
  if (isLoading) footer = 'Connecting...';
  else if (import.meta.env.DEV) footer = 'Saved reading from January 1, 2027.';
  else if (connection.state === 'loaded') {
    const ago = formatAgo(connection.minutesAgo);
    footer = isReachable ? `Last updated ${ago}.` : `Last seen ${ago}.`;
  }

  return (
    <div className={`not-prose ${className}`}>
      <WebFrame title="homelab.html" className="w-full" scrollY canMaximize>
        <div className="min-h-full bg-[#c0c0c0] px-3 py-2 font-[Times,'Times_New_Roman',serif] text-base leading-tight text-black">
          <h3 className="mt-2 mb-1 text-center text-3xl font-bold text-[#000080]">
            {heading}
          </h3>
          <p className="text-center">{subheading}</p>
          <hr className={RULE} />
          <table className="w-full border-separate border-spacing-0.5 border-2 border-[#eee] text-left [border-style:outset]">
            <thead className="hidden bg-[#000080] text-white sm:table-header-group">
              <tr>
                <th className={CELL}>
                  <span className="sr-only">Face</span>
                </th>
                <th className={CELL}>Server</th>
                <th className={CELL}>Job</th>
                <th className={CELL}>Mood</th>
                <th className={CELL}>Status</th>
              </tr>
            </thead>
            <tbody
              className={isOnline || isLoading ? 'bg-white' : 'bg-[#dddddd]'}
            >
              {getServers(status).map((server) => {
                const hasSignal = isOnline && server.value !== null;
                const face = hasSignal ? server.face : server.offlineFace;
                const mood = hasSignal ? server.mood : server.offlineMood;
                const reading = (
                  <span
                    className={`font-[Courier,monospace] text-sm font-bold whitespace-nowrap ${
                      hasSignal || isLoading
                        ? 'text-[#006400]'
                        : 'text-[#a00000]'
                    }`}
                  >
                    {hasSignal && server.hasBar ? (
                      <Bar percent={server.value ?? 0} />
                    ) : null}
                    {hasSignal ? server.reading : null}
                    {!hasSignal && !isLoading ? 'NO SIGNAL' : null}
                    {isLoading ? 'CONNECTING' : null}
                  </span>
                );
                return (
                  <tr key={server.name}>
                    <td
                      className={`${CELL} bg-[#ffffcc] text-center font-[Courier,monospace] font-bold whitespace-nowrap`}
                    >
                      <span aria-hidden="true">{isLoading ? '...' : face}</span>
                    </td>
                    <td className={CELL}>
                      <b>{server.name}</b>
                      <span className="block sm:hidden">
                        <span className="block text-sm">{server.job}</span>
                        <i className="block">{isLoading ? '...' : mood}</i>
                        {reading}
                      </span>
                    </td>
                    <td className={WIDE_CELL}>{server.job}</td>
                    <td className={WIDE_CELL}>
                      <i>{isLoading ? '...' : mood}</i>
                    </td>
                    <td className={WIDE_CELL}>{reading}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-4 text-center">
            Denial {isOnline || isLoading ? 'has been' : 'was'} fine for{' '}
            <span className="inline-flex gap-px border-2 border-[#cccccc] bg-[#444444] p-px align-middle font-[Courier,monospace] text-lg leading-none font-bold text-[#33ff33] [border-style:inset]">
              <span className="sr-only">
                {uptimeDays === null ? 'unknown' : Math.floor(uptimeDays)}
              </span>
              {[0, 1, 2, 3, 4, 5].map((place) => (
                <span
                  key={place}
                  aria-hidden="true"
                  className="bg-black px-1 py-0.5"
                >
                  {uptimeDays === null ? '-' : uptime.at(place)}
                </span>
              ))}
            </span>{' '}
            days
          </p>
          <hr className={RULE} />
          <p className="pb-2 text-center text-sm">
            {footer}
            <br />
            {isReachable ? (
              <button
                className="cursor-pointer text-[#0000ee] underline active:text-[#ff0000]"
                onClick={() => setIsUnplugged(!isUnplugged)}
              >
                {isUnplugged ? 'Plug it back in' : 'Unplug the rack'}
              </button>
            ) : null}
            {isReachable && linkToPost ? ' | ' : null}
            {linkToPost ? (
              <Link
                className="text-[#0000ee] underline active:text-[#ff0000]"
                to="/projects/minilab"
              >
                Read how I built it
              </Link>
            ) : null}
          </p>
        </div>
      </WebFrame>
    </div>
  );
}
