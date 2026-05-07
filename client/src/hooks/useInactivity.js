import { useCallback, useEffect, useRef, useState } from "react";

const INACTIVITY_TIMEOUT_KEY = "time_tracker_inactivity_timeout";
const DEFAULT_INACTIVITY_TIMEOUT = 60;

export function useInactivity(
  timerStatus,
  activeCategoryId,
  changeCategory,
  categories,
) {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isReturnPrompt, setIsReturnPrompt] = useState(false);
  const [previousCategoryId, setPreviousCategoryId] = useState(null);
  const [switchedToInactivity, setSwitchedToInactivity] = useState(false);

  const timeoutRef = useRef(null);
  const inactivityCategory = categories.find(
    (cat) => cat.name === "Inactivité",
  );

  const getTimeoutSeconds = useCallback(() => {
    const stored = localStorage.getItem(INACTIVITY_TIMEOUT_KEY);
    return stored ? Number(stored) : DEFAULT_INACTIVITY_TIMEOUT;
  }, []);

  const resetInactivityTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (timerStatus === "running") {
      timeoutRef.current = setTimeout(() => {
        setShowPrompt(true);
        setIsReturnPrompt(false);
      }, getTimeoutSeconds() * 1000);
    }
  }, [timerStatus, getTimeoutSeconds]);

  const handleActivity = useCallback(() => {
    if (timerStatus !== "running") return;

    // If switched to inactivity and activity detected, show return prompt
    if (switchedToInactivity && !showPrompt) {
      setShowPrompt(true);
      setIsReturnPrompt(true);
      return;
    }

    // Reset timeout
    resetInactivityTimeout();
  }, [timerStatus, switchedToInactivity, showPrompt, resetInactivityTimeout]);

  const confirmSwitch = useCallback(() => {
    if (isReturnPrompt) {
      // Return to previous category
      if (previousCategoryId) {
        changeCategory(previousCategoryId);
      }
      setSwitchedToInactivity(false);
      setPreviousCategoryId(null);
    } else {
      // Switch to inactivity
      if (inactivityCategory && activeCategoryId !== inactivityCategory.id) {
        setPreviousCategoryId(activeCategoryId);
        changeCategory(inactivityCategory.id);
        setSwitchedToInactivity(true);
      }
    }
    setShowPrompt(false);
    setIsReturnPrompt(false);
    // Restart timeout after action
    resetInactivityTimeout();
  }, [
    isReturnPrompt,
    previousCategoryId,
    changeCategory,
    inactivityCategory,
    activeCategoryId,
    resetInactivityTimeout,
  ]);

  const cancelSwitch = useCallback(() => {
    setShowPrompt(false);
    setIsReturnPrompt(false);
    // Restart timeout
    resetInactivityTimeout();
  }, [resetInactivityTimeout]);

  useEffect(() => {
    if (timerStatus !== "running") {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setShowPrompt(false);
      setIsReturnPrompt(false);
      setSwitchedToInactivity(false);
      setPreviousCategoryId(null);
      return;
    }

    // Add event listeners
    const events = ["mousemove", "click", "keydown", "scroll", "touchstart"];
    const handler = () => handleActivity();

    events.forEach((event) => {
      document.addEventListener(event, handler, { passive: true });
    });

    // Start initial timeout
    resetInactivityTimeout();

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handler);
      });
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [timerStatus, handleActivity, resetInactivityTimeout]);

  return {
    showPrompt,
    isReturnPrompt,
    confirmSwitch,
    cancelSwitch,
  };
}
