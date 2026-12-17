"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  ReactNode,
} from "react";
import { usePathname } from "next/navigation";

interface CallbackPopupContextType {
  isOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
  isPackageOpen: boolean;
  closePackage: () => void;
}

const CallbackPopupContext = createContext<CallbackPopupContextType | undefined>(
  undefined
);

export function CallbackPopupProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const shouldAutoOpen = !pathname.startsWith("/booking");

  const [isOpen, setIsOpen] = useState(shouldAutoOpen);
  const [hasPendingPackage, setHasPendingPackage] = useState(shouldAutoOpen);
  const [isPackageOpen, setIsPackageOpen] = useState(false);

  const openPopup = useCallback(() => {
    setIsPackageOpen(false);
    setIsOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    setIsOpen(false);
    if (hasPendingPackage) {
      setHasPendingPackage(false);
      setIsPackageOpen(true);
    }
  }, [hasPendingPackage]);

  const closePackage = useCallback(() => {
    setIsPackageOpen(false);
  }, []);

  return (
    <CallbackPopupContext.Provider
      value={{ isOpen, openPopup, closePopup, isPackageOpen, closePackage }}
    >
      {children}
    </CallbackPopupContext.Provider>
  );
}

export function useCallbackPopup() {
  const context = useContext(CallbackPopupContext);
  if (context === undefined) {
    throw new Error("useCallbackPopup must be used within CallbackPopupProvider");
  }
  return context;
}
