// SPDX-License-Identifier: LGPL-3.0-or-later
// The `engine` entry point: the sync engine, the ports a host implements for it, and the few helpers a host needs to
// treat paths and versions as the engine does. The decision table, the queue and the first sync stay internal.
export * from "./engine";
export * from "./ports";
export { attachmentKind, isMarker } from "./paths";
export { versionOf } from "./version";
