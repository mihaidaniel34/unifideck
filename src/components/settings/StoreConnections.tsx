import { PanelSection, PanelSectionRow, Field } from "@decky/ui";
import { loadTranslations, t } from "../../i18n";
import StoreIcon from "../StoreIcon";
import { Store } from "../../types/store";
import StoreAuthButton from "./StoreAuthButton";

loadTranslations();

type StoreConnection = Store | "epic_secondary";

type StoreConnectionsProps = {
  storeStatus: Record<StoreConnection, string>;
  onLogout: (store: StoreConnection) => void;
  onStartAuth: (store: StoreConnection) => void;
};

type StoreConfig = {
  key: StoreConnection;
  iconStore: Store;
  label: string;
  notInstalledStatus?: string;
  notInstalledMessage?: string;
};

const STORES: StoreConfig[] = [
  {
    key: "epic",
    iconStore: "epic",
    label: "storeConnections.epicGames",
    notInstalledStatus: "legendary_not_installed",
    notInstalledMessage: "storeConnections.legendaryNotInstalled",
  },
  {
    key: "epic_secondary",
    iconStore: "epic",
    label: "Epic Secondary",
    notInstalledStatus: "legendary_not_installed",
    notInstalledMessage: "storeConnections.legendaryNotInstalled",
  },
  { key: "gog", iconStore: "gog", label: "storeConnections.gog" },
  {
    key: "amazon",
    iconStore: "amazon",
    label: "storeConnections.amazonGames",
    notInstalledStatus: "nile_not_installed",
    notInstalledMessage: "storeConnections.nileNotInstalled",
  },
];

const StoreConnections = ({
  storeStatus,
  onLogout,
  onStartAuth,
}: StoreConnectionsProps) => {
  return (
    <PanelSection title={t("storeConnections.title")}>
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        {STORES.map(
          ({ key, iconStore, label, notInstalledStatus, notInstalledMessage }) => {
            const status = storeStatus[key];
            const isConnected = status === "connected";
            const isCheckingOrError =
              status === "checking" ||
              status === "error" ||
              status === notInstalledStatus;
            const labelText = label.startsWith("storeConnections.")
              ? t(label)
              : label;

            return (
              <div key={key}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: 0,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <StoreIcon
                      store={iconStore}
                      size="18px"
                      color={isConnected ? "#4ade80" : "#fff"}
                    />
                    <span style={{ fontSize: "14px" }}>{labelText}</span>
                  </div>

                  {!isCheckingOrError && (
                    <StoreAuthButton
                      store={key}
                      status={status}
                      onLogout={onLogout}
                      onStartAuth={onStartAuth}
                    />
                  )}
                </div>

                {status === notInstalledStatus && notInstalledMessage && (
                  <PanelSectionRow>
                    <Field description={t(notInstalledMessage)} />
                  </PanelSectionRow>
                )}
              </div>
            );
          },
        )}
      </div>
    </PanelSection>
  );
};

export default StoreConnections;
