import { useTranslations } from "next-intl";
import { Tabs, TabsList, TabsTrigger } from "@/shared/ui";
import { SETTINGS_TABS, type SettingsTab } from "../model/tabs";
import { motion } from "framer-motion";

interface Props {
  activeTab: SettingsTab;
  setActiveTab: (tabKey: SettingsTab) => void;
}

export const SettingsTabs = ({ activeTab, setActiveTab }: Props) => {
  const t = useTranslations("settings.tabs");
  const handleTabChange = (tabKey: string): void => setActiveTab(tabKey as SettingsTab);
  const activeIndex = SETTINGS_TABS.findIndex((tab) => tab.tabKey === activeTab);

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange}>
      <TabsList className="relative grid h-11 w-full grid-cols-2 gap-1 rounded-xl border border-white/8 bg-graphite p-1 sm:w-96">
        <div aria-hidden className="pointer-events-none absolute inset-1">
          <motion.div
            className="h-full pr-1"
            style={{ width: "calc((100% + 0.25rem) / 2)" }}
            initial={false}
            animate={{ x: activeIndex === 0 ? "0%" : "100%" }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          >
            <div className="h-full rounded-lg border border-white/10 bg-white/8" />
          </motion.div>
        </div>

        {SETTINGS_TABS.map((tab) => (
          <TabsTrigger
            key={tab.tabKey}
            value={tab.tabKey}
            className="relative z-10 h-full min-w-0 cursor-pointer rounded-lg px-3 text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-foreground data-[state=active]:text-foreground data-[state=inactive]:text-zinc-muted"
          >
            <span className="relative z-10 flex min-w-0 items-center justify-center gap-2">
              <span className={activeTab === tab.tabKey ? "text-accent" : undefined}>
                {tab.icon}
              </span>
              <span className="truncate">{t(tab.tabKey)}</span>
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
