import { motion } from 'motion/react';
import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { ActivityLevel, PreferenceSnapshot, Gender } from '../types';

interface PreferencesScreenProps {
  initialPreferences?: PreferenceSnapshot;
  onSave: (payload: PreferenceSnapshot) => void;
  isSaving?: boolean;
  error?: string | null;
}

const activityOptions: { value: ActivityLevel; label: string; description: string }[] = [
  { value: 'sedentary', label: 'Sedentary', description: 'Desk work, low movement.' },
  { value: 'light', label: 'Light', description: 'Walking + casual training.' },
  { value: 'moderate', label: 'Moderate', description: 'Structured resistance + cardio.' },
  { value: 'active', label: 'Active', description: 'Daily training, two-a-day possible.' },
  { value: 'very-active', label: 'Very active', description: 'Higher-volume athlete load.' },
];

const dietaryOptions = ['low-carb', 'high-protein', 'plant-forward', 'family-friendly'];
const genderOptions: { value: Gender; label: string }[] = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
];

export default function PreferencesScreen({
  initialPreferences,
  onSave,
  isSaving = false,
  error,
}: PreferencesScreenProps) {
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(initialPreferences?.activityLevel ?? 'moderate');
  const [dietary, setDietary] = useState<string[]>(initialPreferences?.dietary ?? ['high-protein']);
  const [gender, setGender] = useState<Gender>(initialPreferences?.gender ?? 'female');
  const [age, setAge] = useState(
    initialPreferences?.age != null ? `${initialPreferences.age}` : ''
  );
  const [validationError, setValidationError] = useState<string | null>(null);
  const [ageTouched, setAgeTouched] = useState(false);

  const isDietaryValid = dietary.length > 0;
  const numericAge = Number(age);
  const isAgeValid =
    age.trim().length > 0 &&
    Number.isFinite(numericAge) &&
    numericAge >= 10 &&
    numericAge <= 100;
  const isFormValid = isDietaryValid && isAgeValid;

  const toggleListItem = (value: string, list: string[], setter: Dispatch<SetStateAction<string[]>>) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleAgeChange = (value: string) => {
    setAge(value);
    if (validationError) {
      setValidationError(null);
    }
  };

  const validateForm = () => {
    if (!isDietaryValid) {
      return 'Choose at least one dietary focus.';
    }
    if (!isAgeValid) {
      return 'Enter your age (between 10 and 100).';
    }
    return null;
  };

  const handleSubmit = () => {
    if (isSaving) {
      return;
    }
    const errorMessage = validateForm();
    if (errorMessage) {
      setValidationError(errorMessage);
      return;
    }

    setValidationError(null);
    onSave({
      activityLevel,
      dietary,
      gender,
      age: numericAge,
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-6 pb-32 space-y-8"
    >
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-on-surface-variant font-label">Preferences</p>
          <h2 className="text-3xl font-headline font-bold text-on-surface leading-tight">
            Tell us how you move & fuel your body
          </h2>
          <p className="text-sm text-on-surface-variant max-w-2xl mx-auto">
            Locking in your training load and dietary focus lets the planner curate realistic blocks.
          </p>
        </div>

      <div className="bg-surface-container-low/80 backdrop-blur-sm rounded-3xl p-6 space-y-6 border border-outline-variant/10 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-headline font-bold text-on-surface">Activity Level</h3>
            <span className="text-xs uppercase tracking-[0.35em] text-on-surface-variant font-label">
              Movement
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activityOptions.map((option) => {
              const isActive = activityLevel === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setActivityLevel(option.value)}
                  className={`flex flex-col rounded-2xl p-4 text-left transition ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-[0_10px_40px_rgba(59,130,246,0.35)]'
                      : 'bg-surface-container-lowest/90 text-on-surface shadow-sm hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)]'
                  }`}
                >
                  <span className="font-headline font-bold text-base">{option.label}</span>
                  <p className={`text-xs mt-1 ${isActive ? 'text-on-primary/75' : 'text-on-surface-variant'}`}>{option.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-headline font-bold uppercase tracking-[0.3em] text-on-surface-variant">
              Dietary focus *
            </h4>
            <span className="text-xs text-primary font-bold">Multi-select</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {dietaryOptions.map((option) => {
              const selected = dietary.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleListItem(option, dietary, setDietary)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition border ${
                    selected
                      ? 'bg-primary text-on-primary shadow-[0_10px_30px_rgba(59,130,246,0.3)]'
                      : 'border border-outline-variant/40 text-on-surface hover:border-primary'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-headline font-bold uppercase tracking-[0.3em] text-on-surface-variant">
              Gender *
            </h4>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {genderOptions.map((option) => {
              const isActive = gender === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setGender(option.value)}
                  className={`flex flex-col text-left rounded-2xl p-4 transition border ${
                    isActive
                      ? 'bg-secondary text-on-secondary border-transparent shadow-[0_10px_30px_rgba(59,130,246,0.25)]'
                      : 'border border-outline-variant/40 text-on-surface hover:border-primary'
                  }`}
                >
                  <span className="text-sm font-semibold">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center">
            <h4 className="text-sm font-headline font-bold uppercase tracking-[0.3em] text-on-surface-variant">
              Age *
            </h4>
          </div>
          <input
            type="number"
            min={10}
            max={100}
            placeholder="Your age"
            value={age}
            onChange={(event) => handleAgeChange(event.target.value)}
            onBlur={() => setAgeTouched(true)}
            className="w-full rounded-2xl border border-outline-variant/40 bg-surface-container-lowest/90 px-4 py-3 text-base font-medium text-on-surface transition focus:border-primary focus:outline-none"
          />
          {ageTouched && !isAgeValid && (
            <p className="text-xs text-red-400">Enter a valid age between 10 and 100.</p>
          )}
        </div>

        <div className="flex flex-col items-end gap-2 pt-4">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isFormValid || isSaving}
            aria-busy={isSaving}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary px-6 py-3 text-sm font-semibold shadow-lg shadow-primary/30 transition hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span className="shine-overlay" aria-hidden="true"></span>
            <span className="relative z-10">{isSaving ? 'Saving...' : 'Save & Continue'}</span>
          </button>
          {validationError && (
            <p className="text-xs text-right text-red-400">{validationError}</p>
          )}
          {error && (
            <p className="text-xs text-right text-red-400">{error}</p>
          )}
        </div>
      </div>
    </motion.section>
  );
}
