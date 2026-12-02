import React, { useCallback, useEffect, useState } from "react";
import {
  Dumbbell,
  HeartHandshake,
  Trophy,
  ExternalLink,
  RefreshCw,
  Coffee,
} from "lucide-react";
import { colors } from "../constants/theme";
import { fetchLeaderboard, getWeekStatus } from "../lib/leaderboard";
import hustleLogo from "../assets/hustle_logo.jpg";

const FORM_URL = "https://forms.gle/MUa1B6t4BFdV3Ra7A";

const steps = [
  {
    title: "Log Your Workouts",
    desc: "Throughout December, every 30 minutes of activity earns a point, up to 3 points per day. Gym classes, yoga, personal training, running, walking, and cycling all count.",
    icon: <Dumbbell />,
    color: colors.neonGreen,
  },
  {
    title: "Backers Pledge",
    desc: "Local downtown restaurants, breweries, businesses, and shops pledge donations based on the total points our coalition racks up.",
    icon: <HeartHandshake />,
    color: colors.neonPink,
  },
];

const thingsToKnow = [
  {
    title: "3 Points Max Per Day",
    desc: "Points are capped at 3 per person, per day — one point for every 30 minutes of activity.",
    color: colors.neonGreen,
  },
  {
    title: "Not on the Team List?",
    desc: 'No problem. In the Google Form, select "Other" and type in your team\'s name to log your points for your team.',
    color: colors.neonPink,
  },
  {
    title: "Flying Solo?",
    desc: 'You don\'t need a team to join the Hustle. Select "Individual" in the Google Form to log your points as an individual.',
    color: colors.neonBlue,
  },
];

const RANK_COLORS = [colors.neonGreen, colors.neonPink, colors.neonBlue];
const SHOW_LIMIT = 10;

const formatUpdated = (date) =>
  date
    ? date.toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

const Stat = ({ label, value, color }) => (
  <div className="p-3 text-center rounded-2xl bg-black/30 border border-zinc-800">
    <div className="text-2xl font-black tabular-nums" style={{ color }}>
      {value}
    </div>
    <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">
      {label}
    </div>
  </div>
);

const RankedRow = ({ rank, name, points, meta, leaderPoints }) => {
  const color = RANK_COLORS[rank - 1] ?? "#52525b";
  const width = leaderPoints > 0 ? (points / leaderPoints) * 100 : 0;

  return (
    <div className="py-2.5 border-b border-zinc-800/70 last:border-0">
      <div className="flex items-baseline gap-3">
        <span
          className="w-6 shrink-0 text-center text-sm font-black tabular-nums"
          style={{ color: RANK_COLORS[rank - 1] ?? "#71717a" }}
        >
          {rank}
        </span>
        <span className="min-w-0 flex-1 truncate font-bold">{name}</span>
        <span
          className="shrink-0 min-w-[3.25rem] text-right font-black tabular-nums"
          style={{ color: RANK_COLORS[rank - 1] ?? "#e4e4e7" }}
        >
          {points}
          <span className="ml-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            pts
          </span>
        </span>
      </div>
      <div className="mt-1.5 ml-9 flex items-center gap-2">
        <div className="h-1.5 flex-1 rounded-full bg-zinc-800/80 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.max(width, 2)}%`,
              backgroundColor: color,
            }}
          />
        </div>
        <span className="shrink-0 text-[10px] font-black uppercase tracking-widest text-gray-500">
          {meta}
        </span>
      </div>
    </div>
  );
};

const LeaderboardPanel = ({ title, accent, children }) => (
  <div className="p-5 rounded-2xl bg-black/20 border border-zinc-800">
    <h4
      className="mb-3 text-xs font-black uppercase tracking-widest"
      style={{ color: accent }}
    >
      {title}
    </h4>
    {children}
  </div>
);

const LeaderboardSkeleton = () => (
  <div className="animate-pulse">
    <div className="grid grid-cols-3 gap-3 mb-6">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-20 rounded-2xl bg-zinc-800/60" />
      ))}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[0, 1].map((panel) => (
        <div
          key={panel}
          className="p-5 rounded-2xl bg-black/20 border border-zinc-800"
        >
          <div className="h-3 w-28 rounded bg-zinc-800 mb-5" />
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="mb-4">
              <div
                className="h-3 rounded bg-zinc-800 mb-2"
                style={{ width: `${85 - row * 8}%` }}
              />
              <div className="h-1.5 rounded bg-zinc-800/70" />
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const WEEK_ACCENTS = [colors.neonGreen, colors.neonPink, colors.neonBlue];

const WeekCard = ({ week, accent }) => {
  const status = getWeekStatus(week);
  const winners = week.winners ?? [];
  const isFinal = status === "final";
  const isLive = status === "in-progress";

  return (
    <div
      className={`p-4 rounded-2xl bg-black/20 border ${
        isLive ? "border-zinc-600" : "border-zinc-800"
      }`}
    >
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <span
          className="text-[10px] font-black uppercase tracking-widest"
          style={{ color: accent }}
        >
          {week.label}
        </span>
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">
          Ends {week.endLabel}
        </span>
      </div>

      {isFinal && winners.length > 0 ? (
        <div className="space-y-1.5">
          {winners.map((winner) => (
            <div
              key={winner.name}
              className="flex items-baseline justify-between gap-2"
            >
              <span className="min-w-0 truncate text-sm font-bold">
                {winner.name}
              </span>
              <span
                className="shrink-0 text-xs font-black tabular-nums"
                style={{ color: accent }}
              >
                {winner.points} pts
              </span>
            </div>
          ))}
          <div className="flex items-center gap-1.5 pt-1 text-[10px] font-black uppercase tracking-widest text-gray-500">
            <Coffee className="w-3 h-3" style={{ color: accent }} />
            {winners.length === 1 ? "Mug winner" : "Mug winners"}
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm font-bold">
            {isFinal ? "No winner" : isLive ? "In progress" : "Up next"}
          </p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-gray-600">
            {isFinal
              ? "No workouts logged"
              : isLive
                ? `Winner after ${week.endLabel}`
                : `Starts ${week.startLabel}`}
          </p>
        </>
      )}
    </div>
  );
};

const WeeklyWinners = ({ weeks }) => (
  <div className="mt-6 pt-6 border-t border-zinc-800">
    <div className="flex items-center gap-2 mb-1">
      <Coffee
        className="w-5 h-5 shrink-0"
        style={{ color: colors.neonGreen }}
      />
      <h4
        className="text-xs font-black uppercase tracking-widest"
        style={{ color: colors.neonGreen }}
      >
        Weekly Mug Winners
      </h4>
    </div>
    <p className="mb-4 text-xs text-gray-500">
      Top individual each week takes home a Sanford Holiday Hustle coffee mug.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {weeks.map((week, index) => (
        <WeekCard
          key={week.label}
          week={week}
          accent={WEEK_ACCENTS[index % WEEK_ACCENTS.length]}
        />
      ))}
    </div>
  </div>
);

const Leaderboard = () => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [showAllIndividuals, setShowAllIndividuals] = useState(false);
  const [showAllTeams, setShowAllTeams] = useState(false);

  const load = useCallback(async (signal) => {
    setStatus("loading");
    try {
      const next = await fetchLeaderboard({ signal });
      setData(next);
      setUpdatedAt(new Date());
      setStatus("ready");
    } catch (error) {
      if (error?.name === "AbortError") return;
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const individuals = data?.individuals ?? [];
  const teams = data?.teams ?? [];
  const weeks = data?.weeks ?? [];
  const visibleIndividuals = showAllIndividuals
    ? individuals
    : individuals.slice(0, SHOW_LIMIT);
  const visibleTeams = showAllTeams ? teams : teams.slice(0, SHOW_LIMIT);
  const updatedLabel = formatUpdated(updatedAt);
  const isLoading = status === "loading";
  const leaderPoints = individuals[0]?.points ?? 0;

  return (
    <div className="mt-12 p-6 md:p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Trophy
            className="w-8 h-8 shrink-0"
            style={{ color: colors.neonBlue }}
          />
          <div>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter">
              Leaderboard
            </h3>
            <p
              className="text-[10px] font-black uppercase tracking-widest"
              style={{ color: colors.neonPink }}
            >
              Live standings
              {updatedLabel ? ` — updated ${updatedLabel}` : ""}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => load()}
          disabled={isLoading}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-zinc-700 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-white hover:border-zinc-500 transition-colors disabled:cursor-wait"
          aria-label="Refresh standings"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      {isLoading && !data ? <LeaderboardSkeleton /> : null}

      {status === "error" && !data ? (
        <div className="p-8 text-center rounded-2xl border border-zinc-800 bg-black/20">
          <p className="font-bold mb-1">Couldn't load live standings</p>
          <p className="text-sm text-gray-500 mb-4">
            The Google Sheet may be temporarily unavailable. Try again in a
            moment.
          </p>
          <button
            type="button"
            onClick={() => load()}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm transition-transform hover:scale-105"
            style={{ backgroundColor: colors.neonGreen, color: "black" }}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Try Again
          </button>
        </div>
      ) : null}

      {status === "error" && data ? (
        <p
          className="mb-4 text-xs font-bold uppercase tracking-widest"
          style={{ color: colors.neonPink }}
        >
          Couldn't refresh — showing the last standings.
        </p>
      ) : null}

      {data ? (
        <>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Stat
              label="Points"
              value={data.totals.points}
              color={colors.neonGreen}
            />
            <Stat
              label="Hustlers"
              value={data.totals.hustlers}
              color={colors.neonPink}
            />
            <Stat
              label="Teams"
              value={data.totals.teams}
              color={colors.neonBlue}
            />
          </div>

          {individuals.length === 0 ? (
            <div className="p-8 text-center rounded-2xl border border-zinc-800 bg-black/20">
              <p className="font-bold mb-1">No workouts logged yet</p>
              <p className="text-sm text-gray-500">
                Be the first to put points on the board.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <LeaderboardPanel
                title="Top Individuals"
                accent={colors.neonGreen}
              >
                {visibleIndividuals.map((person, i) => (
                  <RankedRow
                    key={`${person.name}-${i}`}
                    rank={i + 1}
                    name={person.name}
                    points={person.points}
                    meta={`${person.activeDays} ${
                      person.activeDays === 1 ? "day" : "days"
                    }`}
                    leaderPoints={leaderPoints}
                  />
                ))}
                {individuals.length > SHOW_LIMIT ? (
                  <button
                    type="button"
                    onClick={() => setShowAllIndividuals((value) => !value)}
                    className="mt-3 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
                  >
                    {showAllIndividuals
                      ? "Show top 10"
                      : `Show all ${individuals.length}`}
                  </button>
                ) : null}
              </LeaderboardPanel>

              <LeaderboardPanel title="Top Teams" accent={colors.neonPink}>
                {visibleTeams.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No team totals yet. Pick a team on the Google Form to get
                    yours on the board.
                  </p>
                ) : (
                  visibleTeams.map((team, i) => (
                    <RankedRow
                      key={`${team.name}-${i}`}
                      rank={i + 1}
                      name={team.name}
                      points={team.points}
                      meta={`${team.memberCount} ${
                        team.memberCount === 1 ? "member" : "members"
                      }`}
                      leaderPoints={teams[0]?.points ?? 0}
                    />
                  ))
                )}
                {teams.length > SHOW_LIMIT ? (
                  <button
                    type="button"
                    onClick={() => setShowAllTeams((value) => !value)}
                    className="mt-3 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
                  >
                    {showAllTeams
                      ? "Show top 10"
                      : `Show all ${teams.length}`}
                  </button>
                ) : null}
              </LeaderboardPanel>
            </div>
          )}

          <WeeklyWinners weeks={weeks} />

          <p className="mt-6 text-[10px] text-gray-600 uppercase tracking-widest text-center">
            Points cap at 3 per person, per day · Live from the Sanford Holiday
            Hustle sheet
          </p>
        </>
      ) : null}
    </div>
  );
};

const HolidayHustle = () => (
  <section className="max-w-4xl mx-auto px-4 py-16">
    <div className="mb-12">
      <img
        src={hustleLogo}
        alt="The Sanford Holiday Hustle, December 2026"
        className="w-48 md:w-64 aspect-square object-cover rounded-full mx-auto mb-8"
      />
      <div
        className="text-xs font-black mb-2 uppercase tracking-widest"
        style={{ color: colors.neonPink }}
      >
        December 2026
      </div>
      <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase italic tracking-tighter">
        Sanford <span style={{ color: colors.neonGreen }}>Holiday Hustle</span>
      </h2>
      <p className="text-xl text-gray-400">
        Turn everyday health, reps, and miles into real holiday magic for
        Sanford neighbors who need it most.
      </p>
    </div>

    <p className="text-gray-400 leading-relaxed mb-12">
      The Sanford Holiday Hustle is a city-wide fitness coalition bringing
      together gyms, run clubs, fitness clubs, studios, and individuals for one
      massive, combined cause: supporting local families in need through Ladies
      327 Inc. Instead of a financial donation, we're asking for our sweat
      equity and our community's incredible energy.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
      {steps.map((step) => (
        <div
          key={step.title}
          className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all"
        >
          <div className="mb-4 p-3 rounded-xl bg-zinc-800 w-fit">
            {React.cloneElement(step.icon, {
              className: "w-6 h-6",
              style: { color: step.color },
            })}
          </div>
          <h3 className="text-xl font-bold mb-2">{step.title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
        </div>
      ))}
    </div>

    <div className="mb-12">
      <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-6">
        Things to Know
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {thingsToKnow.map((item) => (
          <div
            key={item.title}
            className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800"
          >
            <h4
              className="text-sm font-black uppercase tracking-widest mb-2"
              style={{ color: item.color }}
            >
              {item.title}
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 text-center">
      <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">
        Ready to Hustle?
      </h3>
      <p className="text-gray-400 mb-6">
        Submit your workouts on our Google Form to add to the city-wide total.
      </p>
      <a
        href={FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-transform hover:scale-105"
        style={{ backgroundColor: colors.neonGreen, color: "black" }}
      >
        Log Your Score <ExternalLink className="w-4 h-4" />
      </a>
    </div>

    <Leaderboard />
  </section>
);

export default HolidayHustle;
