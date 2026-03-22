import LogoIcon from '../components/LogoIcon';
import type { PreferenceSnapshot } from '../types';

interface ProfileScreenProps {
  userName: string;
  userAge: number;
  userHeight: number;
  preferences: PreferenceSnapshot | null;
}

export default function ProfileScreen({ userName, userAge, userHeight, preferences }: ProfileScreenProps) {
  return (
    <section className="min-h-[60vh] px-6 pb-20 pt-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-3 rounded-3xl bg-surface-container-lowest/90 border border-outline-variant/20 px-6 py-5 shadow-lg">
          <LogoIcon size={40} />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant font-label">User</p>
            <h2 className="text-3xl font-headline font-bold text-on-surface">{userName}</h2>
          </div>
          <span className="ml-auto rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold text-primary uppercase tracking-[0.3em]">
            Active
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <InfoCard label="Age" value={`${userAge} yrs`} />
          <InfoCard label="Height" value={`${userHeight} cm`} />
          <InfoCard
            label="Timeline"
            value="Next upload due"
            helper="Keep your scan weekly to keep the AI stable."
          />
        </div>

        <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-low/80 p-6 space-y-4 shadow-[0_20px_60px_rgba(15,23,42,0.1)]">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-headline font-bold text-on-surface">Diet & start preferences</h3>
            <span className="text-xs uppercase tracking-[0.3em] text-on-surface-variant font-label">Locked</span>
          </div>
          {preferences ? (
            <div className="space-y-2 text-sm text-on-surface-variant">
              <p>
                Activity level: <span className="text-on-surface font-semibold">{preferences.activityLevel}</span>
              </p>
              <p>
                Dietary focus: <span className="text-on-surface font-semibold">{preferences.dietary.join(', ')}</span>
              </p>
            </div>
          ) : (
            <p className="text-sm text-on-surface-variant">
              Save your activity and dietary focus and it will surface here once locked.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

interface InfoCardProps {
  label: string;
  value: string;
  helper?: string;
}

function InfoCard({ label, value, helper }: InfoCardProps) {
  return (
    <div className="rounded-3xl bg-surface-container-lowest/90 border border-outline-variant/10 p-4 shadow-sm space-y-1">
      <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant font-label">{label}</p>
      <p className="text-xl font-headline font-bold text-on-surface">{value}</p>
      {helper && <p className="text-[11px] text-on-surface-variant">{helper}</p>}
    </div>
  );
}
