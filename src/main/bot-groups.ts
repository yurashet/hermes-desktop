import { getConnectionConfig } from "./config";
import { requestLocalBotGroup } from "./hermes";
import {
  validateBotGroupRequest,
  type BotGroupOperation,
} from "../shared/bot-groups";

/** Installation-owner capability. No credentials or execution state cross IPC. */
export async function botGroupsRequest(
  connectionId: unknown,
  operation: string,
  input: unknown = {},
): Promise<unknown> {
  const params = validateBotGroupRequest(operation, input);
  const enabled = ["1", "true"].includes(
    process.env.HERMES_DESKTOP_BOT_GROUPS || "",
  );
  if (!enabled) {
    if (operation === "capabilities")
      return { enabled: false, available: false };
    throw new Error(
      "Уключыце HERMES_DESKTOP_BOT_GROUPS для выкарыстання эксперыментальных груп ботаў.",
    );
  }
  if (typeof connectionId !== "string" || !connectionId.trim())
    throw new Error("Патрабуецца падключэнне.");
  // Do not silently fall back to the local installation while viewing a remote
  // connection. Remote owner/authentication scope needs a separate reviewed adapter.
  const config = getConnectionConfig(connectionId);
  if (config.mode !== "local") {
    const error =
      "Эксперыментальныя групы ботаў зараз патрабуюць лакальнай усталёўкі Hermes. Аддаленыя і SSH-падключэнні пакуль не падтрымліваюцца.";
    if (operation === "capabilities")
      return { enabled: true, available: false, error };
    throw new Error(error);
  }
  try {
    const result = await requestLocalBotGroup(
      operation as BotGroupOperation,
      params,
    );
    if (operation === "capabilities") {
      const methods = Array.isArray(result.methods)
        ? result.methods.filter(
            (method): method is string => typeof method === "string",
          )
        : [];
      const available =
        result.protocol_version === 2 &&
        result.driver === true &&
        ["groups.list", "groups.state", "groups.log"].every((method) =>
          methods.includes(method),
        );
      return {
        enabled: true,
        available,
        ...(!available
          ? {
              error:
                "Групы агентаў патрабуюць пратакол v2 і запушчаны драйвер размешчанага пакоя.",
            }
          : {}),
        capabilities: {
          protocol_version: result.protocol_version,
          driver: result.driver === true,
          methods,
        },
      };
    }
    if (operation === "profiles") {
      const profiles = Array.isArray(result.profiles) ? result.profiles : [];
      return {
        profiles: profiles
          .filter((p) => p && typeof p.name === "string")
          .map((p) => ({
            name: p.name,
            display_name:
              typeof p.display_name === "string" ? p.display_name : p.name,
          })),
      };
    }
    return result;
  } catch {
    // A gateway exception may embed its authenticated WebSocket URL or paths.
    const error =
      "Hermes не змог завяршыць запыт групы. Праверце панэль кіравання і абнавіце да пратаколу груп v2. Абнавіце перад паўторнай спробай.";
    if (operation === "capabilities")
      return { enabled: true, available: false, error };
    throw new Error(error);
  }
}
