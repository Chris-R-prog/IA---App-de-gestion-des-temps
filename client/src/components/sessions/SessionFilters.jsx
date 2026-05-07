import { useCallback, useEffect, useState } from "react";

import { useCategories } from "../../hooks/useCategories";
import { useClients } from "../../hooks/useClients";
import { useProjects } from "../../hooks/useProjects";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

export function SessionFilters({ filters, onFiltersChange, onClearFilters }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const { clients } = useClients();
  const { projects } = useProjects();
  const { categories } = useCategories();

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleChange = useCallback((key, value) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleApplyFilters = useCallback(() => {
    const cleanFilters = Object.fromEntries(
      Object.entries(localFilters).filter(
        ([, v]) => v !== "" && v !== null && v !== undefined,
      ),
    );
    onFiltersChange(cleanFilters);
  }, [localFilters, onFiltersChange]);

  const handleClear = useCallback(() => {
    setLocalFilters({});
    onClearFilters();
  }, [onClearFilters]);

  const clientOptions = [
    { value: "", label: "Tous les clients" },
    ...clients.map((client) => ({ value: client.id, label: client.name })),
  ];

  const projectOptions = [
    { value: "", label: "Tous les projets" },
    ...projects.map((project) => ({ value: project.id, label: project.name })),
  ];

  const categoryOptions = [
    { value: "", label: "Toutes les catégories" },
    ...categories.map((category) => ({
      value: category.id,
      label: category.label,
    })),
  ];

  return (
    <div className="space-y-4 rounded border border-outline-variant bg-surface p-4">
      <h3 className="text-h3 text-on-surface">Filtres</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {/* Search */}
        <Input
          type="text"
          placeholder="Rechercher..."
          value={localFilters.search || ""}
          onChange={(e) => handleChange("search", e.target.value)}
        />

        {/* Client Filter */}
        <Select
          options={clientOptions}
          value={localFilters.clientId || ""}
          onChange={(e) =>
            handleChange(
              "clientId",
              e.target.value ? Number(e.target.value) : "",
            )
          }
        />

        {/* Project Filter */}
        <Select
          options={projectOptions}
          value={localFilters.projectId || ""}
          onChange={(e) =>
            handleChange(
              "projectId",
              e.target.value ? Number(e.target.value) : "",
            )
          }
        />

        {/* Category Filter */}
        <Select
          options={categoryOptions}
          value={localFilters.categoryId || ""}
          onChange={(e) =>
            handleChange(
              "categoryId",
              e.target.value ? Number(e.target.value) : "",
            )
          }
        />

        {/* From Date */}
        <Input
          type="date"
          value={
            localFilters.from
              ? localFilters.from.toISOString().split("T")[0]
              : ""
          }
          onChange={(e) =>
            handleChange("from", e.target.value ? new Date(e.target.value) : "")
          }
          placeholder="Depuis"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {/* To Date */}
        <Input
          type="date"
          value={
            localFilters.to ? localFilters.to.toISOString().split("T")[0] : ""
          }
          onChange={(e) =>
            handleChange("to", e.target.value ? new Date(e.target.value) : "")
          }
          placeholder="Jusqu'au"
        />

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            onClick={handleApplyFilters}
            variant="primary"
            className="flex-1"
          >
            Appliquer
          </Button>
          <Button onClick={handleClear} variant="secondary" className="flex-1">
            Réinitialiser
          </Button>
        </div>
      </div>
    </div>
  );
}
