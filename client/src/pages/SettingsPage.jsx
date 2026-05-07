import { AppLayout } from "../components/layout/AppLayout";
import { Card } from "../components/ui/Card";
import { AppPreferences } from "../components/settings/AppPreferences";
import { DataManagement } from "../components/settings/DataManagement";

export function SettingsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-h2 text-on-surface">Paramètres</h1>
          <p className="mt-2 text-body-base text-on-surface-variant">
            Configurez vos préférences et gérez vos données
          </p>
        </div>

        {/* App Preferences Card */}
        <Card>
          <AppPreferences />
        </Card>

        {/* Data Management Card */}
        <Card>
          <DataManagement />
        </Card>
      </div>
    </AppLayout>
  );
}
