import { API_BASE_URL } from "./apiConfig";
import { apiContracts } from "./contracts";

export type LegalArea = {
  id: string;
  name: string;
  slug: string;
};

export type StateRecord = {
  id: string;
  code: string;
  name: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CityRecord = {
  id: string;
  stateId: string;
  name: string;
  normalizedName: string;
  active: boolean;
  center: { lat: number; lng: number };
  createdAt: string;
  updatedAt: string;
};

export type CepAddress = {
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
};

export type Coordinates = {
  lat: number;
  lng: number;
  provider: "stub" | "nominatim" | "manual";
  precision: "cep_centroid" | "street" | "manual";
  confidence: "high" | "medium" | "low";
};

export type GeocodeCepResult = {
  address: CepAddress;
  coordinates: Coordinates | null;
  recoverable: boolean;
  note?: string;
  persistence: string;
};

export type LawyerStatus = "draft" | "pending_review" | "approved" | "rejected" | "suspended";

export type LawyerRecord = {
  id: string;
  profileId: string;
  name: string;
  email: string;
  whatsapp: string;
  oabNumber: string;
  oabState: string;
  mainAreaId: string;
  secondaryAreaIds: string[];
  officeCep: string;
  officeNumber: string;
  officeCity?: string | null;
  officeState?: string | null;
  officeLat?: number | null;
  officeLng?: number | null;
  officeLocationPresent?: boolean;
  officeGeocodeProvider?: Coordinates["provider"] | null;
  officeGeocodePrecision?: Coordinates["precision"] | null;
  officeGeocodeConfidence?: Coordinates["confidence"] | null;
  officeGeocodedAt?: string | null;
  officeLocationStatus?: "validated" | "needs_confirmation" | "pending";
  serviceCityId?: string | null;
  availableForMatches?: boolean;
  avatarUrl?: string | null;
  coverUrl?: string | null;
  miniBio?: string | null;
  fullBio?: string | null;
  instagramUrl?: string | null;
  linkedinUrl?: string | null;
  facebookUrl?: string | null;
  websiteUrl?: string | null;
  status: LawyerStatus;
  mustChangePassword?: boolean;
  accessInvitedAt?: string | null;
  firstLoginCompletedAt?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type LawyerAccessResult = {
  lawyer: LawyerRecord;
  access: {
    status: "invited" | "not_configured" | "failed";
    delivery: "email" | "simulated" | "none" | "failed";
    providerStatus?: "accepted" | "simulated" | "failed";
    invitedAt?: string;
  };
  persistence: string;
};

export type AdminPrayerRequest = {
  id: string;
  message: string;
  anonymous: boolean;
  status: "received" | "read";
  createdAt: string;
  readAt?: string | null;
  client?: {
    id: string;
    name: string;
    email: string;
  } | null;
};

export type AdminUserRecord = {
  id: string;
  role: "client" | "lawyer" | "admin";
  name: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  coverUrl?: string | null;
  blockedAt?: string | null;
  mustChangePassword?: boolean;
  accessInvitedAt?: string | null;
  firstLoginCompletedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  lawyerProfileId?: string | null;
  lawyerStatus?: LawyerStatus | null;
};

export type AccountDeletionRequest = { id: string; profileId: string | null; name: string; email: string; role: "client" | "lawyer" | "admin"; status: "requested" | "in_review" | "completed"; requestedAt: string; dueAt: string; completedAt: string | null; verifiedAt?: string | null; needsRetry?: boolean; needsMediaReview?: boolean; priority: "normal" | "warning" | "overdue" };

export type LawyerFormState = {
  name: string;
  email: string;
  whatsapp: string;
  oabNumber: string;
  oabState: string;
  mainAreaId: string;
  secondaryAreaIds: string[];
  officeCep: string;
  officeNumber: string;
  officeManualLat: string;
  officeManualLng: string;
  serviceStateId: string;
  serviceCityId: string;
  availableForMatches: boolean;
  avatarUrl: string;
  coverUrl: string;
  miniBio: string;
  fullBio: string;
  instagramUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  websiteUrl: string;
  status: LawyerStatus;
};

export type PartnerLogoRecord = {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl?: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PartnerLogoFormState = {
  name: string;
  logoUrl: string;
  websiteUrl: string;
  active: boolean;
};

export type BenefitRecord = {
  id: string;
  title: string;
  description: string;
  badge?: string | null;
  redemptionUrl?: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type BenefitFormState = {
  title: string;
  description: string;
  badge: string;
  redemptionUrl: string;
  active: boolean;
};

export type PaginationRequest = {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
};

export type PaginationMeta = PaginationRequest & {
  total: number;
  totalPages: number;
};

export const emptyLawyerForm: LawyerFormState = {
  name: "",
  email: "",
  whatsapp: "",
  oabNumber: "",
  oabState: "SP",
  mainAreaId: "",
  secondaryAreaIds: [],
  officeCep: "",
  officeNumber: "",
  officeManualLat: "",
  officeManualLng: "",
  serviceStateId: "",
  serviceCityId: "",
  availableForMatches: true,
  avatarUrl: "",
  coverUrl: "",
  miniBio: "",
  fullBio: "",
  instagramUrl: "",
  linkedinUrl: "",
  facebookUrl: "",
  websiteUrl: "",
  status: "pending_review"
};

export const emptyPartnerLogoForm: PartnerLogoFormState = {
  name: "",
  logoUrl: "",
  websiteUrl: "",
  active: true
};

export const emptyBenefitForm: BenefitFormState = {
  title: "",
  description: "",
  badge: "",
  redemptionUrl: "",
  active: true
};

function optionalTrimmed(value: string) {
  const trimmed = value.trim();
  return trimmed || null;
}

function parseManualLocation(form: Pick<LawyerFormState, "officeManualLat" | "officeManualLng">) {
  const latText = form.officeManualLat.trim().replace(",", ".");
  const lngText = form.officeManualLng.trim().replace(",", ".");
  if (!latText && !lngText) return null;
  const lat = Number(latText);
  const lng = Number(lngText);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return { lat, lng };
}

export function buildLawyerPayload(form: LawyerFormState) {
  const manualLocation = parseManualLocation(form);
  return {
    name: form.name.trim(),
    email: form.email.trim(),
    whatsapp: form.whatsapp.trim(),
    oabNumber: form.oabNumber.trim(),
    oabState: form.oabState.trim().toUpperCase(),
    mainAreaId: form.mainAreaId,
    secondaryAreaIds: form.secondaryAreaIds.filter((areaId) => areaId && areaId !== form.mainAreaId),
    officeCep: form.officeCep.trim(),
    officeNumber: form.officeNumber.trim(),
    serviceStateId: form.serviceStateId,
    serviceCityId: form.serviceCityId,
    availableForMatches: form.availableForMatches,
    ...(manualLocation ? { officeManualLocation: manualLocation } : {}),
    avatarUrl: optionalTrimmed(form.avatarUrl),
    coverUrl: optionalTrimmed(form.coverUrl),
    miniBio: optionalTrimmed(form.miniBio),
    fullBio: optionalTrimmed(form.fullBio),
    instagramUrl: optionalTrimmed(form.instagramUrl),
    linkedinUrl: optionalTrimmed(form.linkedinUrl),
    facebookUrl: optionalTrimmed(form.facebookUrl),
    websiteUrl: optionalTrimmed(form.websiteUrl),
    status: form.status
  };
}

const normalizeCep = (value: string) => value.replace(/\D/g, "");

export function buildLawyerUpdatePayload(form: LawyerFormState, original?: LawyerRecord) {
  const payload: Record<string, unknown> = {};

  const name = form.name.trim();
  const email = form.email.trim();
  const whatsapp = form.whatsapp.trim();
  const oabNumber = form.oabNumber.trim();
  const oabState = form.oabState.trim().toUpperCase();
  const officeCep = form.officeCep.trim();
  const officeNumber = form.officeNumber.trim();
  const manualLocation = parseManualLocation(form);
  const optionalFields = {
    avatarUrl: optionalTrimmed(form.avatarUrl),
    coverUrl: optionalTrimmed(form.coverUrl),
    miniBio: optionalTrimmed(form.miniBio),
    fullBio: optionalTrimmed(form.fullBio),
    instagramUrl: optionalTrimmed(form.instagramUrl),
    linkedinUrl: optionalTrimmed(form.linkedinUrl),
    facebookUrl: optionalTrimmed(form.facebookUrl),
    websiteUrl: optionalTrimmed(form.websiteUrl)
  };

  if (original) {
    if (name && name !== original.name) payload.name = name;
    if (email && email !== original.email) payload.email = email;
    if (whatsapp && whatsapp !== original.whatsapp) payload.whatsapp = whatsapp;
    if (oabNumber && oabNumber !== original.oabNumber) payload.oabNumber = oabNumber;
    if (oabState && oabState !== original.oabState) payload.oabState = oabState;
    if (form.mainAreaId && form.mainAreaId !== original.mainAreaId) {
      payload.mainAreaId = form.mainAreaId;
      payload.secondaryAreaIds = form.secondaryAreaIds.filter((areaId) => areaId && areaId !== form.mainAreaId);
    } else if (
      form.secondaryAreaIds.filter((areaId) => areaId && areaId !== form.mainAreaId).join("|") !==
      original.secondaryAreaIds.filter((areaId) => areaId && areaId !== original.mainAreaId).join("|")
    ) {
      payload.secondaryAreaIds = form.secondaryAreaIds.filter((areaId) => areaId && areaId !== form.mainAreaId);
    }
    if (officeCep && normalizeCep(officeCep) !== normalizeCep(original.officeCep)) payload.officeCep = officeCep;
    if (officeNumber && officeNumber !== original.officeNumber) payload.officeNumber = officeNumber;
    if (manualLocation) payload.officeManualLocation = manualLocation;
    if (form.serviceStateId) payload.serviceStateId = form.serviceStateId;
    if (form.serviceCityId) payload.serviceCityId = form.serviceCityId;
    if (form.availableForMatches !== (original.availableForMatches ?? true)) {
      payload.availableForMatches = form.availableForMatches;
    }
    for (const [key, value] of Object.entries(optionalFields)) {
      const originalValue = original[key as keyof typeof optionalFields] ?? null;
      if (value !== originalValue) payload[key] = value;
    }
    if (form.status !== original.status) payload.status = form.status;
    return payload;
  }

  Object.assign(payload, optionalFields, { status: form.status });

  if (name) payload.name = name;
  if (email) payload.email = email;
  if (whatsapp) payload.whatsapp = whatsapp;
  if (oabNumber) payload.oabNumber = oabNumber;
  if (oabNumber && oabState) payload.oabState = oabState;
  if (form.mainAreaId) {
    payload.mainAreaId = form.mainAreaId;
    payload.secondaryAreaIds = form.secondaryAreaIds.filter((areaId) => areaId && areaId !== form.mainAreaId);
  }
  if (officeCep) payload.officeCep = officeCep;
  if (officeNumber) payload.officeNumber = officeNumber;
  if (manualLocation) payload.officeManualLocation = manualLocation;
  if (form.serviceStateId) payload.serviceStateId = form.serviceStateId;
  if (form.serviceCityId) payload.serviceCityId = form.serviceCityId;

  return payload;
}

export function buildLawyerStatusPatch(status: LawyerStatus) {
  return { status };
}

export function buildPrayerRequestStatusPatch(status: AdminPrayerRequest["status"]) {
  return { status };
}

export function buildUserBlockedPatch(blocked: boolean) {
  return { blocked };
}

export function lawyerToForm(lawyer: LawyerRecord): LawyerFormState {
  return {
    name: lawyer.name,
    email: lawyer.email,
    whatsapp: lawyer.whatsapp,
    oabNumber: lawyer.oabNumber,
    oabState: lawyer.oabState,
    mainAreaId: lawyer.mainAreaId,
    secondaryAreaIds: lawyer.secondaryAreaIds ?? [],
    officeCep: lawyer.officeCep,
    officeNumber: lawyer.officeNumber,
    officeManualLat: "",
    officeManualLng: "",
    serviceStateId: "",
    serviceCityId: lawyer.serviceCityId ?? "",
    availableForMatches: lawyer.availableForMatches ?? true,
    avatarUrl: lawyer.avatarUrl ?? "",
    coverUrl: lawyer.coverUrl ?? "",
    miniBio: lawyer.miniBio ?? "",
    fullBio: lawyer.fullBio ?? "",
    instagramUrl: lawyer.instagramUrl ?? "",
    linkedinUrl: lawyer.linkedinUrl ?? "",
    facebookUrl: lawyer.facebookUrl ?? "",
    websiteUrl: lawyer.websiteUrl ?? "",
    status: lawyer.status
  };
}

export function buildPartnerLogoPayload(form: PartnerLogoFormState) {
  return {
    name: form.name.trim(),
    logoUrl: form.logoUrl.trim(),
    websiteUrl: optionalTrimmed(form.websiteUrl),
    active: form.active
  };
}

export function buildBenefitPayload(form: BenefitFormState) {
  return {
    title: form.title.trim(),
    description: form.description.trim(),
    badge: optionalTrimmed(form.badge),
    redemptionUrl: optionalTrimmed(form.redemptionUrl),
    active: form.active
  };
}

export class AdminApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "AdminApiError";
  }
}


const SESSION_STORAGE_KEY = "meu_advogado_admin_session";

function clearStoredAdminSessionOnAuthFailure(status: number) {
  if (status !== 401 && status !== 403) return;
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
}

async function parseJson<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    clearStoredAdminSessionOnAuthFailure(response.status);
    const message = data?.error?.message ?? "Falha ao chamar API admin.";
    throw new AdminApiError(message, response.status);
  }
  return data as T;
}

function authHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
}

function authOnlyHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`
  };
}

function paginationQuery(pagination?: PaginationRequest) {
  if (!pagination) return "";
  const params = new URLSearchParams();
  params.set("page", String(pagination.page));
  params.set("pageSize", String(pagination.pageSize));
  if (pagination.search?.trim()) params.set("search", pagination.search.trim());
  if (pagination.status?.trim()) params.set("status", pagination.status.trim());
  return `?${params.toString()}`;
}

export async function fetchAreas(): Promise<LegalArea[]> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.areas}`);
  const data = await parseJson<{ areas: LegalArea[] }>(response);
  return data.areas;
}

export async function fetchStates(): Promise<StateRecord[]> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.states}`);
  return (await parseJson<{ states: StateRecord[] }>(response)).states;
}

export async function fetchStateCities(stateId: string): Promise<CityRecord[]> {
  const path = apiContracts.stateCities.replace(":stateId", encodeURIComponent(stateId));
  const response = await fetch(`${API_BASE_URL}${path}`);
  return (await parseJson<{ cities: CityRecord[] }>(response)).cities;
}

export async function fetchAdminStates(token: string): Promise<StateRecord[]> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminStates}?page=1&pageSize=50`, { headers: authHeaders(token) });
  return (await parseJson<{ states: StateRecord[] }>(response)).states;
}

export async function createAdminState(token: string, input: { code: string; name: string; active: boolean }) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminStates}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ ...input, code: input.code.trim().toUpperCase(), name: input.name.trim() })
  });
  return parseJson<{ state: StateRecord }>(response);
}

export async function updateAdminState(token: string, id: string, input: Partial<Pick<StateRecord, "code" | "name" | "active">>) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminStateById.replace(":id", encodeURIComponent(id))}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify(input)
  });
  return parseJson<{ state: StateRecord }>(response);
}

export async function deleteAdminState(token: string, id: string) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminStateById.replace(":id", encodeURIComponent(id))}`, {
    method: "DELETE",
    headers: authOnlyHeaders(token)
  });
  if (!response.ok) await parseJson(response);
}

export async function fetchAdminCities(token: string, stateId?: string): Promise<CityRecord[]> {
  const cities: CityRecord[] = [];
  let page = 1;
  while (true) {
    const params = new URLSearchParams({ page: String(page), pageSize: "50", includeInactive: "true" });
    if (stateId) params.set("stateId", stateId);
    const response = await fetch(`${API_BASE_URL}${apiContracts.adminCities}?${params}`, { headers: authHeaders(token) });
    const data = await parseJson<{ cities: CityRecord[]; pagination?: PaginationMeta }>(response);
    cities.push(...data.cities);
    if (!data.pagination || page >= data.pagination.totalPages) return cities;
    page += 1;
  }
}

export async function createAdminCity(
  token: string,
  input: { stateId: string; name: string; active: boolean; center?: { lat: number; lng: number } }
) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminCities}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ ...input, name: input.name.trim() })
  });
  return parseJson<{ city: CityRecord }>(response);
}

export async function updateAdminCity(
  token: string,
  id: string,
  input: Partial<Pick<CityRecord, "stateId" | "name" | "active" | "center">>
) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminCityById.replace(":id", encodeURIComponent(id))}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify(input)
  });
  return parseJson<{ city: CityRecord }>(response);
}

export async function deleteAdminCity(token: string, id: string) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminCityById.replace(":id", encodeURIComponent(id))}`, {
    method: "DELETE",
    headers: authOnlyHeaders(token)
  });
  if (!response.ok) await parseJson(response);
}

export async function geocodeCep(token: string, cep: string, officeNumber?: string): Promise<GeocodeCepResult> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminGeocodeCep}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ cep, ...(officeNumber?.trim() ? { officeNumber: officeNumber.trim() } : {}) })
  });
  return parseJson<GeocodeCepResult>(response);
}

export async function createLawyer(token: string, form: LawyerFormState): Promise<LawyerAccessResult> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminLawyers}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(buildLawyerPayload(form))
  });
  return parseJson<LawyerAccessResult>(response);
}

export async function updateLawyer(token: string, lawyerId: string, form: LawyerFormState, original?: LawyerRecord) {
  const response = await fetch(
    `${API_BASE_URL}${apiContracts.adminLawyerById.replace(":id", encodeURIComponent(lawyerId))}`,
    {
      method: "PATCH",
      headers: authHeaders(token),
      body: JSON.stringify(buildLawyerUpdatePayload(form, original))
    }
  );
  return parseJson<{ lawyer: LawyerRecord }>(response);
}

export async function inviteLawyerAccess(token: string, lawyerId: string): Promise<LawyerAccessResult> {
  const response = await fetch(
    `${API_BASE_URL}${apiContracts.adminLawyerAccessInvite.replace(":id", encodeURIComponent(lawyerId))}`,
    {
      method: "POST",
      headers: authHeaders(token)
    }
  );
  return parseJson<LawyerAccessResult>(response);
}

export async function fetchLawyers(token: string, pagination?: PaginationRequest): Promise<{ lawyers: LawyerRecord[]; pagination?: PaginationMeta; persistence: string }> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminLawyers}${paginationQuery(pagination)}`, {
    headers: authHeaders(token)
  });
  return parseJson<{ lawyers: LawyerRecord[]; pagination?: PaginationMeta; persistence: string }>(response);
}

export async function updateLawyerStatus(token: string, lawyerId: string, status: LawyerStatus) {
  const response = await fetch(
    `${API_BASE_URL}${apiContracts.adminLawyerById.replace(":id", encodeURIComponent(lawyerId))}`,
    {
      method: "PATCH",
      headers: authHeaders(token),
      body: JSON.stringify(buildLawyerStatusPatch(status))
    }
  );
  return parseJson<{ lawyer: LawyerRecord }>(response);
}

export async function uploadLawyerImage(
  token: string,
  input: { kind: "avatar" | "cover"; fileName: string; mimeType: string; base64Data: string }
) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminLawyerMedia}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(input)
  });
  return parseJson<{ image: { url: string; path: string; contentType: string }; persistence: string }>(response);
}

export async function fetchPrayerRequests(token: string, pagination?: PaginationRequest): Promise<{ requests: AdminPrayerRequest[]; pagination?: PaginationMeta; persistence: string }> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminPrayerRequests}${paginationQuery(pagination)}`, {
    headers: authHeaders(token)
  });
  return parseJson<{ requests: AdminPrayerRequest[]; pagination?: PaginationMeta; persistence: string }>(response);
}

export async function updatePrayerRequestStatus(token: string, requestId: string, status: AdminPrayerRequest["status"]) {
  const response = await fetch(
    `${API_BASE_URL}${apiContracts.adminPrayerRequestById.replace(":id", encodeURIComponent(requestId))}`,
    {
      method: "PATCH",
      headers: authHeaders(token),
      body: JSON.stringify(buildPrayerRequestStatusPatch(status))
    }
  );
  return parseJson<{ request: AdminPrayerRequest }>(response);
}

export async function fetchAdminUsers(token: string, pagination?: PaginationRequest): Promise<{ users: AdminUserRecord[]; pagination?: PaginationMeta; persistence: string }> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminUsers}${paginationQuery(pagination)}`, {
    headers: authHeaders(token)
  });
  return parseJson<{ users: AdminUserRecord[]; pagination?: PaginationMeta; persistence: string }>(response);
}

export async function fetchAccountDeletionRequests(token: string): Promise<{ requests: AccountDeletionRequest[] }> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminAccountDeletionRequests}`, { headers: authHeaders(token) });
  return parseJson<{ requests: AccountDeletionRequest[] }>(response);
}

export async function updateAccountDeletionRequest(token: string, id: string, status: "in_review") {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminAccountDeletionRequests}/${encodeURIComponent(id)}`, { method: "PATCH", headers: authHeaders(token), body: JSON.stringify({ status }) });
  return parseJson<{ request: AccountDeletionRequest }>(response);
}

export async function executeAccountDeletionRequest(token: string, id: string) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60_000);
  try {
    const response = await fetch(`${API_BASE_URL}${apiContracts.adminAccountDeletionRequests}/${encodeURIComponent(id)}/execute`, {
      method: "POST", headers: authHeaders(token), signal: controller.signal,
      body: JSON.stringify({ confirmation: "DELETE_ACCOUNT_AND_DATA" })
    });
    const result = await parseJson<{ request: AccountDeletionRequest }>(response);
    if (result.request?.status !== "completed" || !result.request.verifiedAt || result.request.profileId !== null || result.request.email !== "") {
      throw new Error("Exclusão sem verificação final.");
    }
    return result;
  } catch (error) {
    if (controller.signal.aborted) throw new AdminApiError("A execução pode continuar no servidor. Atualize a página para conferir o pedido antes de tentar novamente.", 408);
    throw error;
  } finally { clearTimeout(timer); }
}

export async function updateAdminUserBlocked(token: string, userId: string, blocked: boolean) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminUserById.replace(":id", encodeURIComponent(userId))}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify(buildUserBlockedPatch(blocked))
  });
  return parseJson<{ user: AdminUserRecord }>(response);
}

export async function fetchPartnerLogos(token: string, pagination?: PaginationRequest): Promise<{ partners: PartnerLogoRecord[]; pagination?: PaginationMeta; persistence: string }> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminPartnerLogos}${paginationQuery(pagination)}`, {
    headers: authHeaders(token)
  });
  return parseJson<{ partners: PartnerLogoRecord[]; pagination?: PaginationMeta; persistence: string }>(response);
}

export async function createPartnerLogo(token: string, form: PartnerLogoFormState) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminPartnerLogos}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(buildPartnerLogoPayload(form))
  });
  return parseJson<{ partner: PartnerLogoRecord; persistence: string }>(response);
}

export async function deletePartnerLogo(token: string, id: string) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminPartnerLogos}/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authOnlyHeaders(token)
  });
  if (!response.ok) await parseJson(response);
}

export async function uploadPartnerLogo(
  token: string,
  input: { fileName: string; mimeType: string; base64Data: string }
) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminPartnerLogoMedia}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ kind: "partnerLogo", ...input })
  });
  return parseJson<{ image: { url: string; path: string; contentType: string }; persistence: string }>(response);
}

export async function fetchBenefits(token: string, pagination?: PaginationRequest): Promise<{ benefits: BenefitRecord[]; pagination?: PaginationMeta; persistence: string }> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminBenefits}${paginationQuery(pagination)}`, {
    headers: authHeaders(token)
  });
  return parseJson<{ benefits: BenefitRecord[]; pagination?: PaginationMeta; persistence: string }>(response);
}

export async function createBenefit(token: string, form: BenefitFormState) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminBenefits}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(buildBenefitPayload(form))
  });
  return parseJson<{ benefit: BenefitRecord; persistence: string }>(response);
}

export async function updateBenefit(token: string, id: string, form: BenefitFormState) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminBenefitById.replace(":id", encodeURIComponent(id))}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify(buildBenefitPayload(form))
  });
  return parseJson<{ benefit: BenefitRecord; persistence: string }>(response);
}

export async function deleteBenefit(token: string, id: string) {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminBenefitById.replace(":id", encodeURIComponent(id))}`, {
    method: "DELETE",
    headers: authOnlyHeaders(token)
  });
  if (!response.ok) await parseJson(response);
}


export type AdminDashboardData = {
  operations: {
    prayers: { total: number; pending: number; read: number; readPercentage: number };
    partners: { total: number; active: number; inactive: number; activePercentage: number };
    benefits: { total: number; active: number; inactive: number; activePercentage: number };
  };
  generatedAt: string;
  users: { total: number; clients: number; lawyerAccounts: number; blocked: number; newLast30Days: number };
  lawyers: { total: number; available: number; approvedUnavailable: number; statuses: Record<LawyerStatus, number> };
  coverage: { activeCities: number; servedCities: number; unservedCities: number; percentage: number; servedStates: number };
  regions: Array<{ name: string; count: number; percentage: number }>;
  states: Array<{ code: string; name: string; count: number; available: number; percentage: number }>;
};
export async function fetchAdminDashboard(token: string, signal?: AbortSignal): Promise<AdminDashboardData> {
  const response = await fetch(`${API_BASE_URL}${apiContracts.adminDashboard}`, { headers: authHeaders(token), signal, cache: "no-store" });
  return parseJson<AdminDashboardData>(response);
}
