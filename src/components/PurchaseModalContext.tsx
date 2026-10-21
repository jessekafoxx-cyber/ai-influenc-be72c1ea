import { createContext, useContext, useState, type ReactNode } from "react";

interface PurchaseModalContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const PurchaseModalContext = createContext<PurchaseModalContextValue | null>(
  null,
);

export const PurchaseModalProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <PurchaseModalContext.Provider
      value={{
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
      }}
    >
      {children}
    </PurchaseModalContext.Provider>
  );
};

export const usePurchaseModal = () => {
  const ctx = useContext(PurchaseModalContext);
  if (!ctx) {
    throw new Error(
      "usePurchaseModal must be used within PurchaseModalProvider",
    );
  }
  return ctx;
};
