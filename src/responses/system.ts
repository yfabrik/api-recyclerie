import type { ApiDataResponse } from "../types/response.js";

/** Database engines the API runs on: MariaDB in production, SQLite in dev and tests. */
export const SYSTEM_DATABASE_DIALECTS = ["mariadb", "sqlite"] as const;
export type SystemDatabaseDialect = (typeof SYSTEM_DATABASE_DIALECTS)[number];

/** The database the API is connected to. */
export interface SystemDatabaseDto {
  dialect: SystemDatabaseDialect;
  /** Server version without vendor suffix, e.g. `"11.4.13"` or `"3.44.2"`. */
  version: string;
  /**
   * Bytes taken by the app's data and indexes, `null` when the size could not be read.
   * MariaDB's figure is an estimate from table statistics.
   */
  usedBytes: number | null;
  /**
   * Used bytes plus the free space the database keeps reserved, `null` when the
   * size could not be read.
   */
  diskBytes: number | null;
}

/** `GET /api/system/database` */
export type SystemDatabaseResponse = ApiDataResponse<SystemDatabaseDto>;
