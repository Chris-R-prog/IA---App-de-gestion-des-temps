import { useCallback, useEffect, useState } from "react";

import { sessionService } from "../services/sessionService";

export function useSessions() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({});

  const refreshSessions = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const nextSessions = await sessionService.listSessions(filters);
      setSessions(nextSessions);
    } catch (apiError) {
      setError(apiError.message || "Unable to load sessions");
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeoutId = window.setTimeout(refreshSessions, 0);

    return () => window.clearTimeout(timeoutId);
  }, [refreshSessions]);

  const createSession = useCallback(async (payload) => {
    setError("");

    const session = await sessionService.createSession(payload);
    setSessions((currentSessions) => [session, ...currentSessions]);

    return session;
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  return {
    sessions,
    isLoading,
    error,
    filters,
    createSession,
    refreshSessions,
    updateFilters,
    clearFilters,
  };
}
