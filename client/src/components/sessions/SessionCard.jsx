import { formatDate } from "../../utils/formatDate";
import { formatTime } from "../../utils/formatTime";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

export function SessionCard({ session }) {
  // Calculate total duration from time entries
  const totalDurationSeconds = session.timeEntries.reduce(
    (sum, entry) => sum + entry.durationSeconds,
    0,
  );

  // Get dominant category or categories summary
  const getCategories = () => {
    if (!session.timeEntries || session.timeEntries.length === 0) return [];
    return session.timeEntries.map((entry) => entry.category);
  };

  const categories = getCategories();

  // Calculate estimated cost
  const estimatedCost = session.client?.hourlyRate
    ? (totalDurationSeconds / 3600) * session.client.hourlyRate
    : null;

  return (
    <Card>
      <div className="space-y-3">
        {/* Header: Project and Client */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-on-surface">
              {session.project?.name || "Sans projet"}
            </h3>
            <p className="text-sm text-on-surface-variant">
              {session.client?.name || "Sans client"}
            </p>
          </div>
          <span className="text-sm font-medium text-on-surface-variant">
            {formatDate(session.startedAt)}
          </span>
        </div>

        {/* Title if present */}
        {session.title && (
          <p className="text-sm text-on-surface">{session.title}</p>
        )}

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge key={cat.id} color={cat.color}>
                {cat.name}
              </Badge>
            ))}
          </div>
        )}

        {/* Duration and Cost */}
        <div className="flex items-center justify-between border-t border-outline-variant pt-3">
          <div className="text-sm">
            <p className="text-on-surface-variant">Durée</p>
            <p className="font-medium text-on-surface">
              {formatTime(totalDurationSeconds)}
            </p>
          </div>

          {estimatedCost && (
            <div className="text-right text-sm">
              <p className="text-on-surface-variant">Coût estimé</p>
              <p className="font-medium text-on-surface">
                {estimatedCost.toFixed(2)} €
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
