import { formatDate } from "../../utils/formatDate";
import { formatTime } from "../../utils/formatTime";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

export function SessionsTable({ sessions }) {
  // Helper to get all categories formatted
  const getSessionCategories = (session) => {
    if (!session.timeEntries || session.timeEntries.length === 0) return [];

    // Group by category and sum duration
    const categoryMap = {};
    session.timeEntries.forEach((entry) => {
      if (!categoryMap[entry.category.id]) {
        categoryMap[entry.category.id] = {
          ...entry.category,
          duration: 0,
        };
      }
      categoryMap[entry.category.id].duration += entry.durationSeconds;
    });

    // Sort by duration descending
    const sorted = Object.values(categoryMap).sort(
      (a, b) => b.duration - a.duration,
    );

    return sorted.slice(0, 3);
  };

  // Helper to calculate total duration
  const getTotalDuration = (session) => {
    return session.timeEntries.reduce(
      (sum, entry) => sum + entry.durationSeconds,
      0,
    );
  };

  // Helper to calculate estimated cost
  const getEstimatedCost = (session) => {
    if (!session.client?.hourlyRate) return null;
    const durationHours = getTotalDuration(session) / 3600;
    return durationHours * session.client.hourlyRate;
  };

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-[760px] w-full">
          <thead>
            <tr className="border-b border-outline-variant">
              <th className="px-4 py-3 text-left text-sm font-semibold text-on-surface">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-on-surface">
                Client
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-on-surface">
                Projet
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-on-surface">
                Catégories
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-on-surface">
                Durée
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-on-surface">
                Coût estimé
              </th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => {
              const estimatedCost = getEstimatedCost(session);
              const totalDuration = getTotalDuration(session);
              const categories = getSessionCategories(session);

              return (
                <tr
                  key={session.id}
                  className="border-b border-outline-variant hover:bg-surface-container-low"
                >
                  <td className="px-4 py-3 text-sm text-on-surface">
                    {formatDate(session.startedAt)}
                  </td>
                  <td className="px-4 py-3 text-sm text-on-surface">
                    {session.client?.name || "-"}
                  </td>
                  <td className="px-4 py-3 text-sm text-on-surface">
                    {session.project?.name || "-"}
                  </td>
                  <td className="px-4 py-3 text-sm text-on-surface">
                    {categories.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                          <Badge key={category.id} color={category.color}>
                            {category.name}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium text-on-surface">
                    {formatTime(totalDuration)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium text-on-surface">
                    {estimatedCost ? `${estimatedCost.toFixed(2)} €` : "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
