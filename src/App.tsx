import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { api } from "./api";
import { getHistoryWorkout } from "./history";
import {
  DEFAULT_PREPARATION_SECONDS,
  formatTime,
  getNextStep,
  withPreparation,
  workoutDuration,
} from "./timer";
import { isPresetAdded, togglePresetWorkout } from "./presets";
import { type Account, type AppData, type Wod, type Workout } from "./types";
import { bodyPartLabels, equipmentLabels, filterWods, toWodWorkout } from "./wods";

type AuthMode = "login" | "register";

const starterWorkouts: Workout[] = [
  {
    id: "starter-hiit",
    name: "HIIT — 30 / 15",
    rounds: 8,
    intervals: [
      { id: "hiit-work", kind: "work", label: "Praca", seconds: 30 },
      { id: "hiit-rest", kind: "rest", label: "Odpoczynek", seconds: 15 },
    ],
  },
  {
    id: "starter-tabata",
    name: "Tabata — 20 / 10",
    rounds: 8,
    intervals: [
      { id: "tabata-work", kind: "work", label: "Praca", seconds: 20 },
      { id: "tabata-rest", kind: "rest", label: "Odpoczynek", seconds: 10 },
    ],
  },
  {
    id: "starter-beginner",
    name: "Spokojny start — 20 / 40",
    rounds: 6,
    intervals: [
      { id: "beginner-work", kind: "work", label: "Praca", seconds: 20 },
      { id: "beginner-rest", kind: "rest", label: "Odpoczynek", seconds: 40 },
    ],
  },
  {
    id: "starter-equal",
    name: "Równe interwały — 30 / 30",
    rounds: 8,
    intervals: [
      { id: "equal-work", kind: "work", label: "Praca", seconds: 30 },
      { id: "equal-rest", kind: "rest", label: "Odpoczynek", seconds: 30 },
    ],
  },
  {
    id: "starter-endurance",
    name: "Dłuższa regeneracja — 30 / 60",
    rounds: 8,
    intervals: [
      { id: "endurance-work", kind: "work", label: "Praca", seconds: 30 },
      { id: "endurance-rest", kind: "rest", label: "Odpoczynek", seconds: 60 },
    ],
  },
  {
    id: "starter-circuit",
    name: "Obwód — 40 / 20",
    rounds: 8,
    intervals: [
      { id: "circuit-work", kind: "work", label: "Praca", seconds: 40 },
      { id: "circuit-rest", kind: "rest", label: "Odpoczynek", seconds: 20 },
    ],
  },
  {
    id: "starter-intense",
    name: "Intensywny — 45 / 15",
    rounds: 8,
    intervals: [
      { id: "intense-work", kind: "work", label: "Praca", seconds: 45 },
      { id: "intense-rest", kind: "rest", label: "Odpoczynek", seconds: 15 },
    ],
  },
  {
    id: "starter-tempo",
    name: "Tempo — 45 / 30",
    rounds: 8,
    intervals: [
      { id: "tempo-work", kind: "work", label: "Praca", seconds: 45 },
      { id: "tempo-rest", kind: "rest", label: "Odpoczynek", seconds: 30 },
    ],
  },
  {
    id: "starter-sprint",
    name: "Krótkie sprinty — 15 / 45",
    rounds: 10,
    intervals: [
      { id: "sprint-work", kind: "work", label: "Praca", seconds: 15 },
      { id: "sprint-rest", kind: "rest", label: "Odpoczynek", seconds: 45 },
    ],
  },
  {
    id: "starter-long",
    name: "Długi interwał — 60 / 30",
    rounds: 6,
    intervals: [
      { id: "long-work", kind: "work", label: "Praca", seconds: 60 },
      { id: "long-rest", kind: "rest", label: "Odpoczynek", seconds: 30 },
    ],
  },
];

function newId(): string {
  return crypto.randomUUID();
}

function SignIn({ onSignedIn }: { onSignedIn: (account: Account, data: AppData) => void }) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { account } = await api.signIn(username.trim(), pin, mode === "register");
      const { data } = await api.getData();
      onSignedIn(account, data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Logowanie nie powiodło się.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-glow" aria-hidden="true" />
      <section className="auth-card">
        <Brand />
        <p className="eyebrow">TWÓJ TRENING, TWOJE TEMPO</p>
        <h1>{mode === "login" ? "Zaloguj się" : "Utwórz konto"}</h1>
        <p className="muted">
          Zapisuj treningi online i otwieraj je na każdym swoim urządzeniu.
        </p>
        <form className="auth-form" onSubmit={submit}>
          <label>
            Nazwa użytkownika
            <input
              autoComplete="username"
              maxLength={24}
              minLength={3}
              onChange={(event) => setUsername(event.target.value)}
              pattern="(?:[A-Za-z0-9_]|-){3,24}"
              placeholder="np. trener_01"
              required
              value={username}
            />
          </label>
          <label>
            4-cyfrowy PIN
            <input
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              inputMode="numeric"
              maxLength={4}
              minLength={4}
              onChange={(event) => setPin(event.target.value.replace(/\D/g, "").slice(0, 4))}
              pattern="\d{4}"
              placeholder="••••"
              required
              type="password"
              value={pin}
            />
          </label>
          {error && <p className="inline-error" role="alert">{error}</p>}
          <button className="button button-primary button-wide" disabled={busy} type="submit">
            {busy ? "Chwila..." : mode === "login" ? "Zaloguj się" : "Utwórz konto"}
          </button>
        </form>
        <button
          className="text-button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
          type="button"
        >
          {mode === "login" ? "Nie masz konta? Utwórz je" : "Masz już konto? Zaloguj się"}
        </button>
        <p className="auth-note">
          PIN jest prostą blokadą dostępu, nie zabezpieczeniem dla poufnych danych.
          Bez e-maila nie ma możliwości odzyskania zapomnianego PIN-u.
        </p>
      </section>
    </main>
  );
}

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Timer4Cross — strona główna">
      <span className="brand-mark" aria-hidden="true">
        T<span className="brand-mark-accent">4</span>C
      </span>
      <span>Timer<span className="brand-accent">4</span>Cross</span>
    </a>
  );
}

function WorkoutCard({
  workout,
  onStart,
  onAddToWorkouts,
  onSavePreset,
  onDelete,
  canSavePreset,
  isPresetAdded,
  saving,
}: {
  workout: Workout;
  onStart: () => void;
  onAddToWorkouts?: () => void;
  onSavePreset?: () => void;
  onDelete?: () => void;
  canSavePreset?: boolean;
  isPresetAdded?: boolean;
  saving?: boolean;
}) {
  return (
    <article className="workout-card">
      <div className="workout-card-top">
        <div>
          <h3>{workout.name}</h3>
          <p className="muted">
            {workout.rounds} rund · {workout.preparationSeconds ? `Przygotowanie ${workout.preparationSeconds}s · ` : ""}
            {workout.intervals.map((item) => `${item.label} ${item.seconds}s`).join(" / ")}
          </p>
        </div>
        <span className="duration-pill">{formatTime(workoutDuration(workout))}</span>
      </div>
      <div className="card-actions">
        <button className="button button-primary" onClick={onStart} type="button">
          <span aria-hidden="true">▶</span> Start
        </button>
        {onAddToWorkouts && (
          <button className="button button-secondary" disabled={saving} onClick={onAddToWorkouts} type="button">
            {isPresetAdded ? "Usuń z moich treningów" : "Dodaj do moich treningów"}
          </button>
        )}
        {canSavePreset && onSavePreset && (
          <button className="button button-secondary" onClick={onSavePreset} type="button">
            Zapisz jako preset
          </button>
        )}
        {onDelete && (
          <button className="icon-button danger-icon" aria-label={`Usuń ${workout.name}`} onClick={onDelete} type="button">
            ×
          </button>
        )}
      </div>
    </article>
  );
}

function WodCard({ wod, onStart }: { wod: Wod; onStart: (workout: Workout) => void }) {
  const timedWorkout = toWodWorkout(wod);

  return (
    <article className="workout-card wod-card">
      <div className="workout-card-top">
        <div>
          <h3>{wod.name}</h3>
          <p className="muted">{wod.description}</p>
        </div>
        <span className="duration-pill">{wod.format}</span>
      </div>
      <div className="wod-tags" aria-label="Partie ciała i sprzęt">
        {wod.bodyParts.map((part) => (
          <span className="wod-tag" key={part}>{bodyPartLabels[part] ?? part}</span>
        ))}
        {wod.equipment.map((item) => (
          <span className="wod-tag wod-tag-equipment" key={item}>{equipmentLabels[item] ?? item}</span>
        ))}
      </div>
      <div className="card-actions">
        {timedWorkout ? (
          <button className="button button-primary" onClick={() => onStart(timedWorkout)} type="button">
            <span aria-hidden="true">▶</span> Start
          </button>
        ) : (
          <span className="muted wod-no-timer">Bez timera</span>
        )}
      </div>
    </article>
  );
}

function Dashboard({
  account,
  data,
  wods,
  wodLoading,
  wodError,
  saving,
  saveMessage,
  error,
  onSignOut,
  onSave,
  onStart,
}: {
  account: Account;
  data: AppData;
  wods: Wod[];
  wodLoading: boolean;
  wodError: string;
  saving: boolean;
  saveMessage: string;
  error: string;
  onSignOut: () => void;
  onSave: (next: AppData) => Promise<boolean>;
  onStart: (workout: Workout) => void;
}) {
  const [tab, setTab] = useState<"workouts" | "presets" | "history" | "wods">("workouts");
  const [bodyPart, setBodyPart] = useState("all");
  const [equipment, setEquipment] = useState("all");
  const [name, setName] = useState("");
  const [workSeconds, setWorkSeconds] = useState(30);
  const [restSeconds, setRestSeconds] = useState(15);
  const [preparationEnabled, setPreparationEnabled] = useState(false);
  const [preparationSeconds, setPreparationSeconds] = useState(10);
  const [rounds, setRounds] = useState(8);

  async function createWorkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const workout: Workout = {
      id: newId(),
      name: name.trim(),
      rounds,
      ...(preparationEnabled ? { preparationSeconds } : {}),
      intervals: [
        { id: newId(), kind: "work", label: "Praca", seconds: workSeconds },
        { id: newId(), kind: "rest", label: "Odpoczynek", seconds: restSeconds },
      ],
    };
    const saved = await onSave({ ...data, workouts: [workout, ...data.workouts] });
    if (saved) setName("");
  }

  const togglePresetInWorkouts = (preset: Workout) => {
    const workouts = togglePresetWorkout(preset, data.workouts, newId);
    void onSave({ ...data, workouts });
  };

  const saveAsPreset = (workout: Workout) => {
    const preset = { ...withPreparation(workout), id: newId() };
    void onSave({ ...data, presets: [preset, ...data.presets] });
  };

  const deleteWorkout = (workoutId: string) => {
    void onSave({ ...data, workouts: data.workouts.filter((workout) => workout.id !== workoutId) });
  };

  const deletePreset = (presetId: string) => {
    void onSave({ ...data, presets: data.presets.filter((preset) => preset.id !== presetId) });
  };

  const shownPresets = [...starterWorkouts, ...data.presets].map(withPreparation);
  const shownWods = filterWods(wods, bodyPart, equipment);

  return (
    <main className="app-shell">
      <header className="topbar">
        <Brand />
        <div className="account-area">
          <span className="account-name"><span className="online-dot" />{account.username}</span>
          <button className="button button-quiet" onClick={onSignOut} type="button">Wyloguj</button>
        </div>
      </header>

      <section className="welcome-row">
        <div>
          <p className="eyebrow">GOTOWY NA RUCH?</p>
          <h1>Twój trening.</h1>
          <p className="muted">Ułóż interwały, wybierz preset i skup się na swoim tempie.</p>
        </div>
        <div className="welcome-badge" aria-hidden="true"><span>⏱</span></div>
      </section>

      {(error || saveMessage) && (
        <div className={error ? "notice notice-error" : "notice"} role={error ? "alert" : "status"}>
          {error || saveMessage}
        </div>
      )}

      <nav className="tabs" aria-label="Sekcje treningów">
        <button className={tab === "workouts" ? "tab active" : "tab"} onClick={() => setTab("workouts")} type="button">
          Moje treningi <span>{data.workouts.length}</span>
        </button>
        <button className={tab === "presets" ? "tab active" : "tab"} onClick={() => setTab("presets")} type="button">
          Presety <span>{shownPresets.length}</span>
        </button>
        <button className={tab === "history" ? "tab active" : "tab"} onClick={() => setTab("history")} type="button">
          Historia <span>{data.history.length}</span>
        </button>
        <button className={tab === "wods" ? "tab active" : "tab"} onClick={() => setTab("wods")} type="button">
          WOD <span>{wods.length}</span>
        </button>
        <span className="save-status">{saving ? "Synchronizuję…" : "● Zapis online"}</span>
      </nav>

      {tab === "workouts" && (
        <section className="content-grid">
          <div className="list-column">
            {data.workouts.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">↗</span>
                <h2>Twój pierwszy trening czeka</h2>
                <p className="muted">Stwórz własny interwał albo wybierz gotowy preset.</p>
                <button className="button button-secondary" onClick={() => setTab("presets")} type="button">Zobacz presety</button>
              </div>
            ) : (
              <div className="card-list">
                {data.workouts.map((workout) => (
                  <WorkoutCard
                    canSavePreset={!data.presets.some((preset) => preset.name === workout.name)}
                    key={workout.id}
                    onDelete={() => deleteWorkout(workout.id)}
                    onSavePreset={() => saveAsPreset(workout)}
                    onStart={() => onStart(workout)}
                    workout={workout}
                  />
                ))}
              </div>
            )}
          </div>
          <aside className="builder-card">
            <div className="section-heading">
              <span className="section-icon" aria-hidden="true">＋</span>
              <div><h2>Nowy trening</h2><p className="muted">Interwały pracy i odpoczynku</p></div>
            </div>
            <form className="builder-form" onSubmit={createWorkout}>
              <label>
                Nazwa treningu
                <input maxLength={60} onChange={(event) => setName(event.target.value)} placeholder="np. Poranny obwód" required value={name} />
              </label>
              <div className="input-row">
                <label>
                  Praca <small>sekundy</small>
                  <input max={3600} min={1} onChange={(event) => setWorkSeconds(Number(event.target.value))} required type="number" value={workSeconds} />
                </label>
                <label>
                  Odpoczynek <small>sekundy</small>
                  <input max={3600} min={1} onChange={(event) => setRestSeconds(Number(event.target.value))} required type="number" value={restSeconds} />
                </label>
              </div>
              <label className="checkbox-label">
                <input
                  checked={preparationEnabled}
                  onChange={(event) => setPreparationEnabled(event.target.checked)}
                  type="checkbox"
                />
                <span>Dodaj fazę przygotowania</span>
              </label>
              {preparationEnabled && (
                <label>
                  Czas przygotowania <small>sekundy</small>
                  <input
                    max={3600}
                    min={1}
                    onChange={(event) => setPreparationSeconds(Number(event.target.value))}
                    required
                    type="number"
                    value={preparationSeconds}
                  />
                </label>
              )}
              <label>
                Liczba rund
                <input max={50} min={1} onChange={(event) => setRounds(Number(event.target.value))} required type="number" value={rounds} />
              </label>
              <button className="button button-primary button-wide" disabled={saving} type="submit">Dodaj trening <span aria-hidden="true">↗</span></button>
            </form>
          </aside>
        </section>
      )}

      {tab === "presets" && (
        <section className="section-content">
          <div className="section-intro">
            <div><p className="eyebrow">SZYBKI START</p><h2>Wybierz swój rytm</h2></div>
            <p className="muted">Dodaj preset do swoich treningów lub uruchom go od razu.</p>
          </div>
          <div className="card-list">
            {shownPresets.map((preset, index) => (
              <WorkoutCard
                key={preset.id}
                isPresetAdded={isPresetAdded(preset, data.workouts)}
                onAddToWorkouts={() => togglePresetInWorkouts(preset)}
                onDelete={index >= starterWorkouts.length ? () => deletePreset(preset.id) : undefined}
                onStart={() => onStart(preset)}
                saving={saving}
                workout={preset}
              />
            ))}
          </div>
        </section>
      )}

      {tab === "history" && (
        <section className="section-content">
          <div className="section-intro">
            <div><p className="eyebrow">MAŁE KROKI, DUŻY POSTĘP</p><h2>Historia treningów</h2></div>
            <p className="muted">Ukończone treningi zapisują się na Twoim koncie.</p>
          </div>
          {data.history.length === 0 ? (
            <div className="empty-state compact-empty"><span className="empty-icon" aria-hidden="true">⌁</span><h2>Tu pojawią się Twoje treningi</h2><p className="muted">Ukończ pierwszy interwał, aby zacząć budować historię.</p></div>
          ) : (
            <div className="history-list">
              {data.history.map((entry) => {
                const repeatWorkout = getHistoryWorkout(entry, [
                  ...data.workouts,
                  ...shownPresets,
                ], wods);
                return (
                  <article className="history-row" key={entry.id}>
                    <span className="history-check" aria-hidden="true">✓</span>
                    <div><h3>{entry.workoutName}</h3><p className="muted">{new Date(entry.completedAt).toLocaleString("pl-PL", { dateStyle: "medium", timeStyle: "short" })}</p></div>
                    <span className="duration-pill">{formatTime(entry.durationSeconds)}</span>
                    <button
                      aria-label={`Powtórz ${entry.workoutName}`}
                      className="button button-secondary history-repeat"
                      disabled={!repeatWorkout}
                      onClick={() => repeatWorkout && onStart(repeatWorkout)}
                      title={repeatWorkout ? undefined : "Konfiguracja tego treningu nie jest już dostępna."}
                      type="button"
                    >
                      <span aria-hidden="true">↻</span> Powtórz
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
      {tab === "wods" && (
        <section className="section-content">
          <div className="section-intro">
            <h2>Katalog WOD</h2>
          </div>
          <div className="wod-filters">
            <label>
              Partia ciała
              <select value={bodyPart} onChange={(event) => setBodyPart(event.target.value)}>
                <option value="all">Wszystkie</option>
                {Object.entries(bodyPartLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
            <label>
              Sprzęt
              <select value={equipment} onChange={(event) => setEquipment(event.target.value)}>
                <option value="all">Dowolny sprzęt</option>
                {Object.entries(equipmentLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </div>
          {wodError ? (
            <div className="notice notice-error" role="alert">{wodError}</div>
          ) : wodLoading ? (
            <div className="empty-state compact-empty"><span className="loading-orb" /><p className="muted">Ładowanie katalogu WOD…</p></div>
          ) : shownWods.length ? (
            <div className="card-list">{shownWods.map((wod) => <WodCard key={wod.id} onStart={onStart} wod={wod} />)}</div>
          ) : (
            <div className="empty-state compact-empty"><span className="empty-icon" aria-hidden="true">⌕</span><h2>Brak pasujących WOD-ów</h2><p className="muted">Zmień filtry partii ciała lub sprzętu.</p></div>
          )}
        </section>
      )}
      <footer className="app-footer">Timer4Cross <span>·</span> Twój czas, Twoje zasady.</footer>
    </main>
  );
}

function TimerPanel({
  workout,
  saveError,
  onExit,
  onCompleted,
}: {
  workout: Workout;
  saveError: string;
  onExit: () => void;
  onCompleted: (durationSeconds: number) => Promise<void>;
}) {
  const [status, setStatus] = useState<"idle" | "running" | "paused" | "complete">("idle");
  const [phase, setPhase] = useState<"preparation" | "interval">(
    workout.preparationSeconds ? "preparation" : "interval",
  );
  const [intervalIndex, setIntervalIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [remaining, setRemaining] = useState(
    workout.preparationSeconds ?? workout.intervals[0].seconds,
  );
  const [soundOn, setSoundOn] = useState(true);
  const deadline = useRef(0);
  const transitioning = useRef(false);
  const audioContext = useRef<AudioContext | null>(null);
  const interval = workout.intervals[intervalIndex];

  const playCue = useCallback((finished = false) => {
    if (!soundOn || typeof window === "undefined" || !("AudioContext" in window)) return;
    audioContext.current ??= new AudioContext();
    const context = audioContext.current;
    void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = finished ? 880 : 620;
    gain.gain.setValueAtTime(0.001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + (finished ? 0.7 : 0.25));
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + (finished ? 0.72 : 0.27));
  }, [soundOn]);

  const advance = useCallback(() => {
    const next = getNextStep(workout, intervalIndex, round);
    if (next.kind === "complete") {
      setStatus("complete");
      playCue(true);
      void onCompleted(workoutDuration(workout));
      return;
    }
    const nextInterval = workout.intervals[next.intervalIndex];
    setIntervalIndex(next.intervalIndex);
    setRound(next.round);
    setRemaining(nextInterval.seconds);
    deadline.current = Date.now() + nextInterval.seconds * 1000;
    playCue();
  }, [intervalIndex, onCompleted, playCue, round, workout]);

  useEffect(() => {
    if (status !== "running") return;
    transitioning.current = false;
    const tick = () => {
      const nextRemaining = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setRemaining(nextRemaining);
      if (nextRemaining === 0 && !transitioning.current) {
        transitioning.current = true;
        if (phase === "preparation") {
          const firstInterval = workout.intervals[0];
          setPhase("interval");
          setRemaining(firstInterval.seconds);
          deadline.current = Date.now() + firstInterval.seconds * 1000;
          playCue();
        } else {
          advance();
        }
      }
    };
    const intervalId = window.setInterval(tick, 200);
    tick();
    return () => window.clearInterval(intervalId);
  }, [advance, intervalIndex, phase, playCue, round, status, workout.intervals]);

  function start() {
    const firstPhase = workout.preparationSeconds ? "preparation" : "interval";
    const firstDuration = workout.preparationSeconds ?? workout.intervals[0].seconds;
    if (status === "complete") {
      setIntervalIndex(0);
      setRound(1);
      setPhase(firstPhase);
      setRemaining(firstDuration);
      deadline.current = Date.now() + firstDuration * 1000;
    } else if (status === "paused") {
      deadline.current = Date.now() + remaining * 1000;
    } else {
      setIntervalIndex(0);
      setRound(1);
      setPhase(firstPhase);
      setRemaining(firstDuration);
      deadline.current = Date.now() + firstDuration * 1000;
    }
    playCue();
    setStatus("running");
  }

  function pause() {
    setRemaining(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)));
    setStatus("paused");
  }

  function exit() {
    setStatus("idle");
    audioContext.current?.close();
    onExit();
  }

  const phaseDuration = phase === "preparation"
    ? workout.preparationSeconds ?? interval.seconds
    : interval.seconds;
  const progress = status === "complete" ? 100 : Math.min(100, Math.max(0, ((phaseDuration - remaining) / phaseDuration) * 100));
  const phaseLabel = status === "complete"
    ? "TRENING UKOŃCZONY"
    : phase === "preparation"
      ? "PRZYGOTOWANIE"
      : status === "idle"
        ? "GOTOWY DO STARTU"
        : interval.kind === "work" ? "CZAS NA PRACĘ" : "ODPOCZYNEK";
  const phaseClass = phase === "preparation"
    ? "is-preparation"
    : status === "complete"
      ? "is-complete"
      : interval.kind === "rest" ? "is-rest" : "is-work";

  return (
    <main className={`timer-page ${phaseClass}${status !== "idle" ? " is-active" : ""}`}>
      <header className="timer-topbar">
        <Brand />
        <button className="button button-quiet" onClick={exit} type="button">← Wróć do treningów</button>
        <div className="timer-topbar-title">{workout.name}</div>
      </header>
      <section className="timer-stage" aria-live="polite">
        {saveError && <div className="notice notice-error timer-notice" role="alert">{saveError}</div>}
        <div className="timer-title-row">
          <div><p className="eyebrow">{workout.name}</p><p className="muted">Runda {Math.min(round, workout.rounds)} z {workout.rounds}</p></div>
        </div>
        <div className="timer-face">
          <div className="timer-phase">{phaseLabel}</div>
          <div className="timer-count" aria-label={`${remaining} sekund`}>{status === "complete" ? "✓" : formatTime(remaining)}</div>
          <div className="timer-face-total">{formatTime(workoutDuration(workout))}</div>
          <div className="timer-face-round">{Math.min(round, workout.rounds)}/{workout.rounds}</div>
          <div className="timer-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
          <p className="timer-next">{status === "complete"
            ? "Świetna robota. Zapisaliśmy Twój trening."
            : phase === "preparation"
              ? `Następnie: ${interval.label}`
              : null}</p>
        </div>
        <div className="timer-controls">
          {status === "running" ? (
            <button className="button button-primary timer-main-button" onClick={pause} type="button"><span aria-hidden="true">Ⅱ</span> Pauza</button>
          ) : (
            <button className="button button-primary timer-main-button" onClick={start} type="button">
              <span aria-hidden="true">{status === "paused" ? "▶" : status === "complete" ? "↻" : "▶"}</span>
              {status === "paused" ? "Wznów" : status === "complete" ? "Jeszcze raz" : "Start"}
            </button>
          )}
          {status === "idle" ? (
            <button className="button button-secondary" disabled type="button">Zakończ</button>
          ) : status !== "complete" && (
            <button className="button button-secondary" onClick={exit} type="button">Zakończ</button>
          )}
          <button className={`sound-toggle ${soundOn ? "sound-on" : ""}`} onClick={() => setSoundOn(!soundOn)} type="button" aria-pressed={soundOn}>
            <span className={`sound-icon ${soundOn ? "is-on" : "is-off"}`} aria-hidden="true">{soundOn ? "♫" : "♪"}</span> Dźwięk {soundOn ? "wł." : "wył."}
          </button>
        </div>
        <p className="timer-total">Łączny czas: {formatTime(workoutDuration(workout))}</p>
      </section>
    </main>
  );
}

function StopwatchPanel({
  workout,
  saveError,
  onExit,
  onCompleted,
}: {
  workout: Workout;
  saveError: string;
  onExit: () => void;
  onCompleted: (durationSeconds: number) => Promise<void>;
}) {
  const [status, setStatus] = useState<"idle" | "preparing" | "running" | "paused" | "complete">("idle");
  const [phase, setPhase] = useState<"preparation" | "work">("preparation");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [preparationRemaining, setPreparationRemaining] = useState(
    workout.preparationSeconds ?? DEFAULT_PREPARATION_SECONDS,
  );
  const startedAt = useRef<number | null>(null);
  const elapsedBeforeStart = useRef(0);
  const preparationDeadline = useRef(0);
  const completionSent = useRef(false);

  const complete = useCallback((elapsed: number) => {
    if (completionSent.current) return;
    completionSent.current = true;
    startedAt.current = null;
    elapsedBeforeStart.current = elapsed;
    setElapsedSeconds(elapsed);
    setStatus("complete");
    void onCompleted(elapsed);
  }, [onCompleted]);

  useEffect(() => {
    if (status === "preparing") {
      const tickPreparation = () => {
        const remaining = Math.max(0, Math.ceil((preparationDeadline.current - Date.now()) / 1000));
        setPreparationRemaining(remaining);
        if (remaining === 0 && startedAt.current === null) {
          setPhase("work");
          startedAt.current = Date.now() - elapsedBeforeStart.current * 1000;
          setStatus("running");
        }
      };
      const intervalId = window.setInterval(tickPreparation, 200);
      tickPreparation();
      return () => window.clearInterval(intervalId);
    }
    if (status !== "running") return;
    const tick = () => {
      if (startedAt.current === null) return;
      const elapsed = Math.floor((Date.now() - startedAt.current) / 1000);
      if (workout.timeCapSeconds && elapsed >= workout.timeCapSeconds) {
        startedAt.current = null;
        complete(workout.timeCapSeconds);
      } else {
        setElapsedSeconds(elapsed);
      }
    };
    const intervalId = window.setInterval(tick, 200);
    tick();
    return () => window.clearInterval(intervalId);
  }, [complete, status, workout.timeCapSeconds]);

  function start() {
    if (status === "paused") {
      if (phase === "preparation") {
        preparationDeadline.current = Date.now() + preparationRemaining * 1000;
        setStatus("preparing");
      } else {
        startedAt.current = Date.now() - elapsedBeforeStart.current * 1000;
        setStatus("running");
      }
      return;
    }

    if (status === "complete") {
      elapsedBeforeStart.current = 0;
      completionSent.current = false;
      setElapsedSeconds(0);
    }
    const preparationSeconds = workout.preparationSeconds ?? 0;
    if (preparationSeconds > 0) {
      setPhase("preparation");
      setPreparationRemaining(preparationSeconds);
      preparationDeadline.current = Date.now() + preparationSeconds * 1000;
      setStatus("preparing");
    } else {
      setPhase("work");
      startedAt.current = Date.now() - elapsedBeforeStart.current * 1000;
      setStatus("running");
    }
  }

  function pause() {
    if (status === "preparing") {
      setPreparationRemaining(
        Math.max(0, Math.ceil((preparationDeadline.current - Date.now()) / 1000)),
      );
      setStatus("paused");
      return;
    }
    if (startedAt.current !== null) {
      const elapsed = Math.floor((Date.now() - startedAt.current) / 1000);
      if (workout.timeCapSeconds && elapsed >= workout.timeCapSeconds) {
        startedAt.current = null;
        complete(workout.timeCapSeconds);
        return;
      }
      elapsedBeforeStart.current = elapsed;
      setElapsedSeconds(elapsedBeforeStart.current);
    }
    setStatus("paused");
  }

  function skipPreparation() {
    preparationDeadline.current = 0;
    setPreparationRemaining(0);
    setPhase("work");
    startedAt.current = Date.now() - elapsedBeforeStart.current * 1000;
    setStatus("running");
  }

  function finish() {
    const elapsed = status === "running" && startedAt.current !== null
      ? Math.floor((Date.now() - startedAt.current) / 1000)
      : elapsedBeforeStart.current;
    complete(workout.timeCapSeconds ? Math.min(elapsed, workout.timeCapSeconds) : elapsed);
  }

  const isPreparing = phase === "preparation" && status !== "idle" && status !== "complete";
  const displayedSeconds = isPreparing ? preparationRemaining : elapsedSeconds;
  const phaseClass = isPreparing ? "is-preparation" : status === "complete" ? "is-complete" : "is-work";

  return (
    <main className={`timer-page ${phaseClass}${status !== "idle" ? " is-active" : ""}`}>
      <header className="timer-topbar">
        <Brand />
        <button className="button button-quiet" onClick={onExit} type="button">← Wróć do WOD-ów</button>
        <div className="timer-topbar-title">{workout.name}</div>
      </header>
      <section className="timer-stage" aria-live="polite">
        {saveError && <div className="notice notice-error timer-notice" role="alert">{saveError}</div>}
        <div className="timer-title-row">
          <div><p className="eyebrow">{workout.name}</p><p className="muted">
            Stoper{workout.timeCapSeconds ? ` · limit ${formatTime(workout.timeCapSeconds)}` : " · zatrzymaj po ukończeniu WOD-u"}
          </p></div>
        </div>
        <div className="timer-face">
          <div className="timer-phase">{status === "complete"
            ? "TRENING UKOŃCZONY"
            : isPreparing
              ? "PRZYGOTOWANIE"
              : status === "idle"
                ? "GOTOWY DO STARTU"
                : "CZAS TRENINGU"}</div>
          <div className="timer-count" aria-label={`${displayedSeconds} sekund`}>{formatTime(displayedSeconds)}</div>
          <div className="timer-face-total">{formatTime(elapsedSeconds)}</div>
          <div className="timer-face-round">1/1</div>
          <div className="timer-progress" aria-hidden="true">
            <span style={{ width: isPreparing
              ? `${((DEFAULT_PREPARATION_SECONDS - preparationRemaining) / DEFAULT_PREPARATION_SECONDS) * 100}%`
              : "100%" }} />
          </div>
          <p className="timer-next">{status === "complete"
            ? workout.timeCapSeconds && elapsedSeconds >= workout.timeCapSeconds
              ? "Upłynął limit czasu. Zapisaliśmy trening."
              : "Świetna robota. Zapisaliśmy Twój trening."
            : isPreparing
              ? "Przygotuj się. Stoper ruszy po odliczaniu."
              : "Czas rośnie od momentu startu."}</p>
        </div>
        <div className="timer-controls">
          {status === "running" || status === "preparing" ? (
            <button className="button button-primary timer-main-button" onClick={pause} type="button">Ⅱ Pauza</button>
          ) : (
            <button className="button button-primary timer-main-button" onClick={start} type="button">
              {status === "complete" ? "↻ Jeszcze raz" : status === "paused" ? "▶ Wznów" : "▶ Start"}
            </button>
          )}
          {isPreparing && (
            <button className="button button-secondary" onClick={skipPreparation} type="button">Pomiń przygotowanie</button>
          )}
          {phase === "work" && (status === "running" || status === "paused") && (
            <button className="button button-secondary" onClick={finish} type="button">Zakończ WOD</button>
          )}
          {status === "idle" && (
            <button className="button button-secondary" disabled type="button">Zakończ</button>
          )}
        </div>
        <p className="timer-total">{isPreparing
          ? `Przygotowanie: ${formatTime(preparationRemaining)}`
          : `${workout.timeCapSeconds ? `Limit: ${formatTime(workout.timeCapSeconds)}` : "Zapisany czas"} · ${formatTime(elapsedSeconds)}`}</p>
      </section>
    </main>
  );
}

export default function App() {
  const [account, setAccount] = useState<Account | null>(null);
  const [data, setData] = useState<AppData | null>(null);
  const [wods, setWods] = useState<Wod[]>([]);
  const [wodLoading, setWodLoading] = useState(false);
  const [wodError, setWodError] = useState("");
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      try {
        const restoredAccount = await api.currentAccount();
        if (!active) return;
        if (!restoredAccount) {
          setAuthLoading(false);
          return;
        }
        const result = await api.getData();
        if (!active) return;
        setAccount(restoredAccount);
        setData(result.data);
      } catch (reason) {
        if (active) setError(reason instanceof Error ? reason.message : "Nie udało się połączyć z serwerem.");
      } finally {
        if (active) setAuthLoading(false);
      }
    }
    void restoreSession();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!account) {
      setWods([]);
      setWodError("");
      return;
    }

    let active = true;
    setWodLoading(true);
    setWodError("");
    void api.getWods()
      .then((result) => {
        if (active) setWods(result.wods);
      })
      .catch((reason: unknown) => {
        if (active) setWodError(reason instanceof Error ? reason.message : "Nie udało się pobrać katalogu WOD.");
      })
      .finally(() => {
        if (active) setWodLoading(false);
      });
    return () => { active = false; };
  }, [account]);

  const saveData = useCallback(async (nextData: AppData) => {
    setSaving(true);
    setError("");
    setSaveMessage("");
    try {
      await api.saveData(nextData);
      setData(nextData);
      setSaveMessage("Zmiany zapisane online.");
      return true;
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się zapisać danych.");
      return false;
    } finally {
      setSaving(false);
    }
  }, []);

  const handleCompleted = useCallback(async (durationSeconds: number) => {
    if (!data || !activeWorkout) return;
    const historyEntry = {
      id: newId(),
      workoutName: activeWorkout.name,
      workoutId: activeWorkout.id,
      completedAt: new Date().toISOString(),
      durationSeconds,
    };
    await saveData({ ...data, history: [historyEntry, ...data.history].slice(0, 500) });
  }, [activeWorkout, data, saveData]);

  async function signOut() {
    setError("");
    try {
      await api.signOut();
      setAccount(null);
      setData(null);
      setSaveMessage("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się wylogować.");
    }
  }

  if (activeWorkout) {
    if (activeWorkout.stopwatch) {
      return <StopwatchPanel workout={activeWorkout} saveError={error} onCompleted={handleCompleted} onExit={() => setActiveWorkout(null)} />;
    }
    return <TimerPanel workout={activeWorkout} saveError={error} onCompleted={handleCompleted} onExit={() => setActiveWorkout(null)} />;
  }

  if (authLoading) {
    return <main className="loading-screen"><span className="loading-orb" /><p>Przygotowujemy timer…</p></main>;
  }

  if (!account) {
    return <SignIn onSignedIn={(nextAccount, nextData) => { setAccount(nextAccount); setData(nextData); setError(""); }} />;
  }

  if (!data) {
    return (
      <main className="loading-screen">
        <Brand />
        <p>{error || "Ładowanie treningów…"}</p>
        <button className="button button-secondary" onClick={signOut} type="button">Wyloguj</button>
      </main>
    );
  }

  return (
    <Dashboard
      account={account}
      data={data}
      error={error}
      wodError={wodError}
      wodLoading={wodLoading}
      wods={wods}
      onSave={saveData}
      onSignOut={signOut}
      onStart={setActiveWorkout}
      saveMessage={saveMessage}
      saving={saving}
    />
  );
}
