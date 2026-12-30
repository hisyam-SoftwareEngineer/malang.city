// Public barrel export for MOD-02 (Directory).
// Other modules MUST import only from "@/modules/directory", never internal paths.

// Domain predicates (pure) — D4 visibility & role permissions.
export {
  isPubliclyVisible,
  publicVerificationFilter,
  type PublicVerificationFilter,
} from "./domain/place-visibility";
export {
  canChangeVerification,
  canCreatePlace,
  canUpdatePlace,
  canViewAdminListings,
  isDirectoryStaffRole,
} from "./domain/place-permissions";

// Errors (envelope G-09).
export { DirectoryError, DIRECTORY_ERROR_CODES } from "./errors";

// Schemas.
export {
  placeQuerySchema,
  type PlaceQueryInput,
} from "./schemas/place-query.schema";
export {
  adminPlaceQuerySchema,
  type AdminPlaceQueryInput,
} from "./schemas/admin-place-query.schema";
export {
  placeInputSchema,
  placeUpdateSchema,
  verificationMethodSchema,
  verificationStatusSchema,
  type PlaceAccessibilityInput,
  type PlaceInput,
  type PlaceUpdateInput,
} from "./schemas/place-input.schema";
export {
  verificationInputSchema,
  type VerificationInput,
} from "./schemas/verification-input.schema";

// Public UI components (server-rendered, no client JS).
export {
  PlaceCard,
  type PlaceCardData,
  type PlaceCardLabels,
} from "./components/place-card";
export {
  PlaceFilterForm,
  type FilterOption,
  type PlaceFilterLabels,
  type PlaceFilterValues,
} from "./components/place-filter-form";
// Public flow services.
export {
  getPublicPlaceBySlug,
  listPublicCategories,
  listPublicDistricts,
  searchDirectoryPlaces,
} from "./services/place.service";

// Admin/kurator/editor flow services.
export {
  adminCreatePlace,
  adminSearchPlaces,
  adminSetVerification,
  adminUpdatePlace,
  getAdminPlaceById,
  getAdminPlaceStats,
  type AdminActor,
} from "./services/admin-place.service";
// Admin flow client components (form create/edit/verifikasi).
export {
  AdminPlaceForm,
  type AdminPlaceFormLabels,
  type AdminPlaceFormOption,
  type AdminPlaceFormValues,
} from "./components/admin-place-form";
export {
  AdminVerificationForm,
  type AdminVerificationFormLabels,
} from "./components/admin-verification-form";
