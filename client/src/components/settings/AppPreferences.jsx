import { useCallback, useEffect, useState } from "react";

import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

const INACTIVITY_TIMEOUT_KEY = "time_tracker_inactivity_timeout";
const DEFAULT_INACTIVITY_TIMEOUT = 60;

export function AppPreferences() {
  const [timeout, setTimeout] = useState(DEFAULT_INACTIVITY_TIMEOUT);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(INACTIVITY_TIMEOUT_KEY);
    if (stored) {
      setTimeout(Number(stored));
    }
  }, []);

  const handleSave = useCallback(async () => {
    if (timeout <= 0) {
      return;
    }

    setIsSaving(true);

    try {
      // Simulate async save
      localStorage.setItem(INACTIVITY_TIMEOUT_KEY, String(timeout));

      setIsSaved(true);

      // Clear success message after 3 seconds
      const timeoutId = setTimeout(() => {
        setIsSaved(false);
      }, 3000);

      return () => clearTimeout(timeoutId);
    } finally {
      setIsSaving(false);
    }
  }, [timeout]);

  const handleReset = useCallback(() => {
    setTimeout(DEFAULT_INACTIVITY_TIMEOUT);
    setIsSaved(false);
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-h3 text-on-surface">
          Préférences de l'application
        </h3>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Configurez le comportement de l'application
        </p>
      </div>

      <div className="space-y-4">
        {/* Inactivity Timeout */}
        <div className="space-y-2">
          <Input
            label="Délai d'inactivité (secondes)"
            type="number"
            min="10"
            max="3600"
            value={timeout}
            onChange={(e) => setTimeout(Math.max(0, Number(e.target.value)))}
            placeholder="60"
          />
          <p className="text-body-sm text-on-surface-variant">
            Après {timeout} secondes d'inactivité, une alerte s'affichera.
            Minimum 10 secondes, maximum 1 heure.
          </p>
        </div>

        {/* Save/Reset Buttons */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button onClick={handleSave} variant="primary" loading={isSaving}>
            Enregistrer les préférences
          </Button>
          <Button onClick={handleReset} variant="secondary">
            Réinitialiser
          </Button>
        </div>

        {/* Success Message */}
        {isSaved && (
          <div className="rounded-md bg-green-50 p-3 text-body-sm text-green-700 border border-green-200">
            ✓ Préférences enregistrées avec succès
          </div>
        )}
      </div>
    </div>
  );
}
