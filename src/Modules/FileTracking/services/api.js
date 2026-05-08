import { host } from "../../../routes/globalRoutes";

export { host };

export const designationsRoute = `${host}/filetracking/api/designations/`;
export const createDraftRoute = `${host}/filetracking/api/createdraft/`;
export const getDraftRoute = `${host}/filetracking/api/draft/`;
export const createFileRoute = `${host}/filetracking/api/file/`;
export const getFilesRoute = `${host}/filetracking/api/inbox/`;
export const createArchiveRoute = `${host}/filetracking/api/createarchive/`;
export const getArchiveRoute = `${host}/filetracking/api/archive/`;
export const unArchiveRoute = `${host}/filetracking/api/unarchive/`;
export const forwardFileRoute = `${host}/filetracking/api/forwardfile/`;
export const amendFileRoute = `${host}/filetracking/api/amendfile/`;
export const outboxRoute = `${host}/filetracking/api/outbox/`;
export const historyRoute = `${host}/filetracking/api/history/`;
export const getUsernameRoute = `${host}/filetracking/api/dropdown/`;

/** Django routes expect a trailing slash after the primary key. */
export const fileDetailUrl = (id) => `${createFileRoute}${id}/`;
export const historyUrl = (id) => `${historyRoute}${id}/`;
