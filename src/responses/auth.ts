import type {
  PermissionAction,
  PermissionModule,
} from "../enums/index.js";
import type {
  ApiDataResponse,
  ApiMessageResponse,
} from "../types/response.js";
import type { RecycleryRefDto } from "./recycleries.js";
import type { UserBaseDto } from "./users.js";

export type AuthUserDto = Pick<
  UserBaseDto,
  "id" | "username" | "email" | "role" | "phone"
>;

export interface AuthSessionDto {
  token: string;
  user: AuthUserDto;
}

/** The logged-in User as returned when their profile is read or saved. */
export type ProfileUserDto = AuthUserDto &
  Pick<UserBaseDto, "createdAt" | "last_login"> & {
    managedStores: RecycleryRefDto[];
  };

export interface UserProfileDto {
  user: ProfileUserDto;
  permissions: (PermissionAction | "*")[];
  permissionsByModule: Partial<
    Record<PermissionModule, PermissionAction[]>
  >;
}

export type RegisterResponse = ApiDataResponse<AuthSessionDto>;
export type LoginResponse = ApiDataResponse<AuthSessionDto>;
export type UserProfileResponse = ApiDataResponse<UserProfileDto>;
export type UpdateProfileResponse = ApiDataResponse<ProfileUserDto>;
export type UpdatePasswordResponse = ApiMessageResponse;
