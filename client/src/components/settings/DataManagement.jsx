import { useCallback, useState } from "react";

import { Button } from "../ui/Button";

const LOCAL_SESSION_STATE_KEYS = [
  "time_tracker_current_session",
  "time_tracker_session_categories",
  "time_tracker_timer_state",
];

export function DataManagement() {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isCleared, setIsCleared] = useState(false);

  const handleClearLocalState = useCallback(() => {
    LOCAL_SESSION_STATE_KEYS.forEach((key) => {
      localStorage.removeItem(key);
    });

    setIsCleared(true);
    setIsConfirming(false);

    // Clear success message after 3 seconds
    setTimeout(() => {
      setIsCleared(false);
    }, 3000);
  }, []);

  const handleCancel = useCallback(() => {
    setIsConfirming(false);
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-h3 text-on-surface">Gestion des données</h3>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Gérez le stockage local de l'application
        </p>
      </div>

      <div className="space-y-4">
        {/* Clear Local State */}
        <div className="rounded border border-outline-variant bg-surface-container-low p-4">
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-on-surface">
                État local de la session
              </h4>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Efface le cache local du navigateur. Les sessions sauvegardées
                en base de données ne seront pas affectées.
              </p>
            </div>

            {!isConfirming ? (
              <Button onClick={() => setIsConfirming(true)} variant="danger">
                Effacer l'état local
              </Button>
            ) : (
              <div className="space-y-2 rounded-md border border-error bg-error/5 p-3">
                <p className="text-body-sm font-medium text-error">
                  ⚠️ Êtes-vous sûr ? Cette action ne peut pas être annulée.
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    onClick={handleClearLocalState}
                    variant="danger"
                    className="flex-1"
                  >
                    Confirmer la suppression
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="secondary"
                    className="flex-1"
                  >
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Success Message */}
        {isCleared && (
          <div className="rounded-md bg-green-50 p-3 text-body-sm text-green-700 border border-green-200">
            ✓ État local effacé avec succès. Les données en base de données sont
            intactes.
          </div>
        )}

        {/* Info Section */}
        <div className="rounded border border-outline-variant bg-surface-container-low p-4">
          <h4 className="font-medium text-on-surface">📊 Informations</h4>
          <ul className="mt-3 space-y-2 text-body-sm text-on-surface-variant">
            <li>
              • Les sessions sauvegardées dans la base de données ne seront
              jamais supprimées
            </li>
            <li>• Seul le cache local du navigateur est affecté</li>
            <li>• Cette action est sûre et peut être répétée à tout moment</li>
            <li>• Vous pouvez toujours consulter votre historique complet</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
