import { memo } from "react";
import { Search, Clock, Mail, Code, ChartLine, Bell } from "lucide-react";
import titleLine from "../../assets/title-line.svg";
import { useI18n } from "../../components/useI18n";
import ProfileAvatar from "../../components/common/ProfileAvatar";
import type { AgentAvatarInfo } from "./MessageRow";

interface Suggestion {
  i18nKey: string;
  text: string;
  Icon: typeof Search;
}

const SUGGESTIONS: Suggestion[] = [
  {
    i18nKey: "chat.suggestionSearch",
    text: "Знайдзі ў інтэрнэце галоўныя тэхнічныя навіны дня",
    Icon: Search,
  },
  {
    i18nKey: "chat.suggestionReminder",
    text: "Усталюй нагадванне правяраць пошту кожны дзень у 9 раніцы",
    Icon: Bell,
  },
  {
    i18nKey: "chat.suggestionEmail",
    text: "Прачытай мае апошнія лісты і падсумуй іх",
    Icon: Mail,
  },
  {
    i18nKey: "chat.suggestionScript",
    text: "Напішы Python-скрыпт для перайменавання ўсіх файлаў у папцы",
    Icon: Code,
  },
  {
    i18nKey: "chat.suggestionSchedule",
    text: "Запланіруй cron-заданне для рэзервовага капіравання базы даных кожную ноч",
    Icon: Clock,
  },
  {
    i18nKey: "chat.suggestionAnalyze",
    text: "Прааналізуй гэты CSV-файл і пакажы ключавыя высновы",
    Icon: ChartLine,
  },
];

interface ChatEmptyStateProps {
  agent?: AgentAvatarInfo;
  onSelectSuggestion: (text: string) => void;
}

export const ChatEmptyState = memo(function ChatEmptyState({
  onSelectSuggestion,
  agent,
}: ChatEmptyStateProps): React.JSX.Element {
  const { t } = useI18n();
  const useProfileAvatar =
    !!agent?.avatar || (!!agent?.name && agent.name !== "default");

  return (
    <div className="chat-empty">
      <div className="chat-empty-icon">
        {useProfileAvatar ? (
          <ProfileAvatar
            name={agent?.name || "default"}
            color={agent?.color}
            avatar={agent?.avatar}
            size={64}
          />
        ) : (
          <span
            className="chat-empty-logo"
            role="img"
            aria-label="Hermes"
            style={{
              maskImage: `url(${titleLine})`,
              WebkitMaskImage: `url(${titleLine})`,
            }}
          />
        )}
      </div>
      <div className="chat-empty-text">{t("chat.emptyTitle")}</div>
      <div className="chat-empty-hint">{t("chat.emptyHint")}</div>
      <div className="chat-empty-suggestions">
        {SUGGESTIONS.map(({ i18nKey, text, Icon }) => (
          <button
            key={i18nKey}
            className="chat-suggestion"
            onClick={() => onSelectSuggestion(text)}
          >
            <Icon size={16} />
            {t(i18nKey)}
          </button>
        ))}
      </div>
    </div>
  );
});
