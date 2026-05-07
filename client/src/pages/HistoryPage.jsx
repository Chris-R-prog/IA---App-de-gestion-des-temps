import { SessionCard } from "../components/sessions/SessionCard";
import { SessionFilters } from "../components/sessions/SessionFilters";
import { SessionsTable } from "../components/sessions/SessionsTable";
import { AppLayout } from "../components/layout/AppLayout";
import { Card } from "../components/ui/Card";
import { useSessions } from "../hooks/useSessions";

export function HistoryPage() {
  const { sessions, isLoading, error, filters, updateFilters, clearFilters } =
    useSessions();

  const handleApplyFilters = (newFilters) => {
    updateFilters(newFilters);
  };

  const handleClearFilters = () => {
    clearFilters();
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-h2 text-on-surface">Historique</h1>
          <p className="mt-2 text-body-base text-on-surface-variant">
            Consultez et filtrez vos sessions de travail
          </p>
        </div>

        {/* Filters */}
        <SessionFilters
          filters={filters}
          onFiltersChange={handleApplyFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Content */}
        {isLoading ? (
          <Card>
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-outline-variant border-t-primary"></div>
                <p className="text-body-base text-on-surface-variant">
                  Chargement des sessions...
                </p>
              </div>
            </div>
          </Card>
        ) : error ? (
          <Card className="border-2 border-error">
            <div className="text-center">
              <p className="text-body-base text-error">Erreur: {error}</p>
            </div>
          </Card>
        ) : sessions.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              {Object.keys(filters).length > 0 ? (
                <>
                  <p className="text-body-base text-on-surface-variant">
                    Aucune session ne correspond aux filtres appliqués
                  </p>
                  <p className="mt-2 text-sm text-on-surface-variant">
                    Essayez d'ajuster vos critères de recherche
                  </p>
                </>
              ) : (
                <>
                  <p className="text-body-base text-on-surface-variant">
                    Aucune session pour le moment
                  </p>
                  <p className="mt-2 text-sm text-on-surface-variant">
                    Créez votre première session depuis le Dashboard
                  </p>
                </>
              )}
            </div>
          </Card>
        ) : (
          <>
            <div className="space-y-4 md:hidden">
              {sessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
            <div className="hidden md:block">
              <SessionsTable sessions={sessions} />
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
