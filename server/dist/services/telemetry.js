// Emit to your warehouse/queue; stub logs to console.
export async function emitTelemetry(event) {
    const id = `telemetry-${Date.now()}`;
    console.log("[telemetry]", id, event);
    return id;
}
