import { RetrievedContext } from "../types.js";

type TelemetryEvent = {
  sessionId: string;
  userId: string;
  message: string;
  response: string;
  retrieved: RetrievedContext[];
};

// Emit to your warehouse/queue; stub logs to console.
export async function emitTelemetry(event: TelemetryEvent): Promise<string> {
  const id = `telemetry-${Date.now()}`;
  console.log("[telemetry]", id, event);
  return id;
}
