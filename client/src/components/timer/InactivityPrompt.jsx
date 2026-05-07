import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

export function InactivityPrompt({
  isVisible,
  isReturnPrompt,
  onConfirm,
  onCancel,
}) {
  if (!isVisible) {
    return null;
  }

  const message = isReturnPrompt
    ? "Activité détectée. Revenir à la catégorie précédente ?"
    : "Aucune activité détectée. Passer en Inactivité ?";

  const confirmLabel = isReturnPrompt
    ? "Revenir à la catégorie précédente"
    : "Passer en Inactivité";

  const cancelLabel = isReturnPrompt
    ? "Garder Inactivité"
    : "Garder la catégorie actuelle";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <Card className="w-full max-w-md">
        <div className="space-y-4">
          <h3 className="text-h3 text-on-surface">
            {isReturnPrompt ? "Retour d'activité" : "Inactivité détectée"}
          </h3>
          <p className="text-body-base text-on-surface-variant">
            {message}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={onCancel}>
              {cancelLabel}
            </Button>
            <Button variant="primary" onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
