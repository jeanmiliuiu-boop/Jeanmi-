interface DropData {
  label: string;
  value: number | boolean;
}
interface PermanentDropData {
  label: string;
  value: boolean | null;
}
const MESSAGE_TYPE: DropData[] = [
  { label: 'Promotion', value: 1 },
  { label: 'Market Update', value: 2 },
  { label: 'System', value: 3 },
];

const FREQUENCY: DropData[] = [
  { label: 'One Time', value: 1 },
  { label: 'Per Day', value: 2 },
  { label: 'Per Week', value: 3 },
  { label: 'Per Month', value: 4 },
  { label: 'Immediately', value: 5 },
];

const LOGIN_STATUS_LIST: DropData[] = [
  { label: 'Success', value: true },
  { label: 'Failure', value: false },
];

const STATUS_LIST_LOCKED: DropData[] = [
  { label: 'Active', value: 1 },
  { label: 'Inactive', value: 0 },
  { label: 'Locked', value: 2 },
];

const STATUS_LIST: DropData[] = [
  { label: 'Active', value: 1 },
  { label: 'Inactive', value: 0 },
];

const PUBLISH_STATUS: DropData[] = [
  { label: 'Unpublish', value: 0 },
  { label: 'Published', value: 1 },
];

const PUBLISH_STATUS_MAP = new Map().set(0, 'Unpublish').set(1, 'Published');

const PAGE_STATUS: DropData[] = [
  { label: 'Disapproval', value: 0 },
  { label: 'Approval', value: 1 },
  { label: 'Pending Approval', value: 2 },
  { label: 'Draft', value: 3 },
];

const PAGE_STATUS_MAP = new Map()
  .set(0, 'Disapproval')
  .set(1, 'Approval')
  .set(2, 'Pending Approval')
  .set(3, 'Draft');

const APPROVAL_ACTION_STATUS_MAP = new Map().set(0, 'Add').set(1, 'Update').set(2, 'Delete');

const PAGE_STATUS_2: DropData[] = [
  { label: 'Draft', value: 0 },
  { label: 'Approved', value: 1 },
  { label: 'Pending Approval', value: 2 },
  { label: 'Disapproval', value: 3 },
];

const PAGE_STATUS_MAP_2 = new Map()
  .set(0, 'Draft')
  .set(1, 'Approved')
  .set(2, 'Pending Approval')
  .set(3, 'Disapproval');

const UPLOAD_FILE_TYPE_OPTION: DropData[] = [
  { label: 'PDF', value: 1 },
  { label: 'Excel', value: 2 },
];

const PUBLISH_PERMANENT_STATUS: PermanentDropData[] = [
  { label: 'All', value: null },
  { label: 'true', value: true },
  { label: 'false', value: false },
];

export {
  MESSAGE_TYPE,
  FREQUENCY,
  LOGIN_STATUS_LIST,
  STATUS_LIST_LOCKED,
  STATUS_LIST,
  PUBLISH_STATUS,
  PAGE_STATUS,
  PAGE_STATUS_MAP,
  PAGE_STATUS_2,
  PAGE_STATUS_MAP_2,
  PUBLISH_STATUS_MAP,
  APPROVAL_ACTION_STATUS_MAP,
  UPLOAD_FILE_TYPE_OPTION,
  PUBLISH_PERMANENT_STATUS,
};
