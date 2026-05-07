import { useEffect, useState } from "react";

import { AppLayout } from "../components/layout/AppLayout";
import { ClientSelector } from "../components/clients/ClientSelector";
import { CreateClientForm } from "../components/clients/CreateClientForm";
import { ProjectSelector } from "../components/projects/ProjectSelector";
import { CreateProjectForm } from "../components/projects/CreateProjectForm";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { TimerCard } from "../components/timer/TimerCard";
import { useCategories } from "../hooks/useCategories";
import { useClients } from "../hooks/useClients";
import { useProjects } from "../hooks/useProjects";
import { useSessions } from "../hooks/useSessions";
import { useTimer } from "../hooks/useTimer";

export function DashboardPage() {
  const {
    clients,
    isLoading,
    error,
    selectedClientId,
    setSelectedClientId,
    createClient,
  } = useClients();
  const {
    projects,
    isLoading: isLoadingProjects,
    error: projectsError,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
  } = useProjects(selectedClientId);
  const {
    categories,
    isLoading: isLoadingCategories,
    error: categoryError,
  } = useCategories();
  const { createSession, refreshSessions } = useSessions();
  const timer = useTimer("");
  const [showCreateClientForm, setShowCreateClientForm] = useState(false);
  const [showCreateProjectForm, setShowCreateProjectForm] = useState(false);
  const [sessionMessage, setSessionMessage] = useState("");
  const [sessionError, setSessionError] = useState("");
  const [isSavingSession, setIsSavingSession] = useState(false);
  const hasClient = Boolean(selectedClientId);
  const hasProject = Boolean(selectedProjectId);
  const hasCategory = Boolean(timer.activeCategoryId);

  const activeCategoryId = timer.activeCategoryId;
  const changeTimerCategory = timer.changeCategory;

  useEffect(() => {
    if (!activeCategoryId && categories[0]) {
      changeTimerCategory(categories[0].id);
    }
  }, [activeCategoryId, categories, changeTimerCategory]);

  async function handleCreateClient(payload) {
    await createClient(payload);
    setShowCreateClientForm(false);
    setShowCreateProjectForm(false);
  }

  async function handleCreateProject(payload) {
    await createProject(payload);
    setShowCreateProjectForm(false);
  }

  function isTimerActive() {
    return timer.status === "running" || timer.status === "paused";
  }

  function confirmSessionSwitch() {
    return window.confirm(
      "Voulez-vous vraiment changer de session ? La session en cours sera sauvegardée automatiquement.",
    );
  }

  async function handleClientChange(nextClientId) {
    if (String(nextClientId) === String(selectedClientId)) {
      return;
    }

    if (isTimerActive() && !confirmSessionSwitch()) {
      return;
    }

    if (isTimerActive()) {
      try {
        const savedSession = await saveCurrentSession();
        timer.saveAndRestartTimer(savedSession);
      } catch (apiError) {
        setSessionError(apiError.message || "Unable to save session");
        return;
      }
    }

    setSelectedClientId(nextClientId);
  }

  async function handleProjectChange(nextProjectId) {
    if (String(nextProjectId) === String(selectedProjectId)) {
      return;
    }

    if (isTimerActive() && !confirmSessionSwitch()) {
      return;
    }

    if (isTimerActive()) {
      try {
        const savedSession = await saveCurrentSession();
        timer.saveAndRestartTimer(savedSession);
      } catch (apiError) {
        setSessionError(apiError.message || "Unable to save session");
        return;
      }
    }

    setSelectedProjectId(nextProjectId);
  }

  async function handleCategoryChange(nextCategoryId) {
    if (String(nextCategoryId) === String(timer.activeCategoryId)) {
      return;
    }

    if (isTimerActive() && !confirmSessionSwitch()) {
      return;
    }

    if (isTimerActive()) {
      try {
        const savedSession = await saveCurrentSession();
        timer.saveAndRestartTimer(savedSession);
      } catch (apiError) {
        setSessionError(apiError.message || "Unable to save session");
        return;
      }
    }

    timer.changeCategory(nextCategoryId);
  }

  function buildSessionPayload(summary) {
    const timeEntries = Object.entries(summary.categoryDurations)
      .filter(([, durationSeconds]) => durationSeconds > 0)
      .map(([categoryId, durationSeconds]) => ({
        categoryId: Number(categoryId),
        durationSeconds,
      }));

    return {
      title: "Work session",
      clientId: Number(selectedClientId),
      projectId: Number(selectedProjectId),
      startedAt: summary.startedAt,
      endedAt: summary.stoppedAt,
      totalSeconds: summary.totalSeconds,
      timeEntries,
    };
  }

  async function saveCurrentSession(
    summary = {
      startedAt: timer.startedAt,
      stoppedAt: new Date().toISOString(),
      totalSeconds: timer.elapsedSeconds,
      categoryDurations: timer.categoryDurations,
    },
  ) {
    setSessionError("");
    setSessionMessage("");

    const payload = buildSessionPayload(summary);

    if (payload.timeEntries.length === 0) {
      throw new Error("No category time to save");
    }

    const savedSession = await createSession(payload);
    const selectedClient = clients.find(
      (client) => String(client.id) === String(selectedClientId),
    );
    const selectedProject = projects.find(
      (project) => String(project.id) === String(selectedProjectId),
    );
    const sessionClient = savedSession.client || selectedClient || null;

    return {
      ...savedSession,
      client: sessionClient
        ? {
            ...sessionClient,
            hourlyRate:
              sessionClient.hourlyRate === null
                ? null
                : Number(sessionClient.hourlyRate),
          }
        : null,
      project: savedSession.project || selectedProject || null,
    };
  }

  async function handleStopTimer() {
    setIsSavingSession(true);
    setSessionError("");
    setSessionMessage("");

    try {
      const savedSession = await saveCurrentSession();
      timer.saveStoppedSession(savedSession);
      await refreshSessions();
      setSessionMessage("Session saved.");
    } catch (apiError) {
      setSessionError(apiError.message || "Unable to save session");
    } finally {
      setIsSavingSession(false);
    }
  }

  return (
    <AppLayout>
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-6 xl:col-span-8">
          <TimerCard
            timer={timer}
            categories={categories}
            hasClient={hasClient}
            hasProject={hasProject}
            hasCategory={hasCategory}
            onCategoryChange={handleCategoryChange}
            onStop={handleStopTimer}
            isSavingSession={isSavingSession}
          >
            <ClientSelector
              clients={clients}
              selectedClientId={selectedClientId}
              onChange={handleClientChange}
              disabled={isLoading || clients.length === 0}
            />
            <ProjectSelector
              projects={projects}
              selectedProjectId={selectedProjectId}
              onChange={handleProjectChange}
              disabled={!selectedClientId || isLoadingProjects}
            />
            {isLoadingCategories && (
              <p className="text-body-sm text-on-surface-variant">
                Loading categories...
              </p>
            )}
          </TimerCard>

          {(sessionMessage || sessionError || categoryError) && (
            <Card className="space-y-2">
              {sessionMessage && (
                <p className="text-body-sm text-primary">{sessionMessage}</p>
              )}
              {sessionError && (
                <p className="text-body-sm text-error">{sessionError}</p>
              )}
              {categoryError && (
                <p className="text-body-sm text-error">{categoryError}</p>
              )}
            </Card>
          )}
        </div>

        <div className="min-w-0 space-y-6 xl:col-span-4">
          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-h3">Clients</h2>
              <Button
                variant="secondary"
                className="px-3 py-2 text-body-sm"
                onClick={() => setShowCreateClientForm((value) => !value)}
              >
                Add client
              </Button>
            </div>

            {isLoading && (
              <p className="text-body-base text-on-surface-variant">
                Loading clients...
              </p>
            )}
            {error && <p className="text-body-sm text-error">{error}</p>}

            {!isLoading && clients.length === 0 && (
              <div className="space-y-2 rounded-md border border-dashed border-outline-variant p-4">
                <p className="text-body-base font-medium text-on-surface">
                  No clients yet
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  Create a client before adding projects.
                </p>
              </div>
            )}

            {showCreateClientForm && (
              <CreateClientForm onCreate={handleCreateClient} />
            )}
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-h3">Projects</h2>
              <Button
                variant="secondary"
                className="px-3 py-2 text-body-sm"
                disabled={!hasClient}
                onClick={() => setShowCreateProjectForm((value) => !value)}
              >
                Add project
              </Button>
            </div>

            {!hasClient && (
              <div className="space-y-2 rounded-md border border-dashed border-outline-variant p-4">
                <p className="text-body-base font-medium text-on-surface">
                  Create a client first
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  Projects must be linked to a client.
                </p>
              </div>
            )}

            {projectsError && (
              <p className="text-body-sm text-error">{projectsError}</p>
            )}

            {showCreateProjectForm && (
              <CreateProjectForm
                disabled={!hasClient}
                onCreate={handleCreateProject}
              />
            )}
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
