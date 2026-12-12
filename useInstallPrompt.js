import { useEffect, useState } from "react";
import {
  initInstallPrompt,
  installAvailable,
  isStandalone,
  promptInstall,
  subscribeInstall,
  waitForInstallEvent,
} from "@/lib/install-prompt";

export function useInstallPrompt() {
  const [available, setAvailable] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    initInstallPrompt();
    setAvailable(installAvailable());
    setInstalled(isStandalone());
    return subscribeInstall(() => {
      setAvailable(installAvailable());
      setInstalled(isStandalone());
    });
  }, []);

  return { available, installed, promptInstall, waitForInstallEvent };
}