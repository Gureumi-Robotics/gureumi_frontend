import DashboardSvg from './svg/dashboard.svg?react';
import ControlSvg from './svg/control.svg?react';
import CpuSvg from './svg/cpu.svg?react';
import MapSvg from './svg/map.svg?react';
import BoxSvg from './svg/box.svg?react';
import BellSvg from './svg/bell.svg?react';
import ListSvg from './svg/list.svg?react';
import UsersSvg from './svg/users.svg?react';
import ChevronSvg from './svg/chevron.svg?react';
import PanelSvg from './svg/panel.svg?react';
import LogoutSvg from './svg/logout.svg?react';
import SearchSvg from './svg/search.svg?react';
import InfoSvg from './svg/info.svg?react';
import LockSvg from './svg/lock.svg?react';
import UpSvg from './svg/up.svg?react';
import DownSvg from './svg/down.svg?react';
import UpLeftSvg from './svg/up-left.svg?react';
import UpRightSvg from './svg/up-right.svg?react';
import DownLeftSvg from './svg/down-left.svg?react';
import DownRightSvg from './svg/down-right.svg?react';
import StopSvg from './svg/stop.svg?react';
import PlusSvg from './svg/plus.svg?react';
import MinusSvg from './svg/minus.svg?react';
import TargetSvg from './svg/target.svg?react';
import ExpandSvg from './svg/expand.svg?react';
import ChevronDownSvg from './svg/chevron-down.svg?react';
import ChevronRightSvg from './svg/chevron-right.svg?react';
import DownloadSvg from './svg/download.svg?react';
import CheckboxUncheckedSvg from './svg/checkbox-unchecked.svg?react';
import CheckboxCheckedSvg from './svg/checkbox-checked.svg?react';
import SearchInputSvg from './svg/search-input.svg?react';
import EyeSvg from './svg/eye.svg?react';
import EyeOffSvg from './svg/eye-off.svg?react';
import CircleCloseSvg from './svg/circle-close.svg?react';
import LoadingSvg from './svg/loading.svg?react';
import AlertErrorSvg from './svg/alert-error.svg?react';

export const iconAssets = {
  dashboard: DashboardSvg,
  control: ControlSvg,
  cpu: CpuSvg,
  map: MapSvg,
  box: BoxSvg,
  bell: BellSvg,
  list: ListSvg,
  users: UsersSvg,
  chevron: ChevronSvg,
  panel: PanelSvg,
  logout: LogoutSvg,
  search: SearchSvg,
  info: InfoSvg,
  lock: LockSvg,
  up: UpSvg,
  down: DownSvg,
  upLeft: UpLeftSvg,
  upRight: UpRightSvg,
  downLeft: DownLeftSvg,
  downRight: DownRightSvg,
  stop: StopSvg,
  plus: PlusSvg,
  minus: MinusSvg,
  target: TargetSvg,
  expand: ExpandSvg,
  chevronDown: ChevronDownSvg,
  chevronRight: ChevronRightSvg,
  download: DownloadSvg,
  checkboxUnchecked: CheckboxUncheckedSvg,
  checkboxChecked: CheckboxCheckedSvg,
  searchInput: SearchInputSvg,
  eye: EyeSvg,
  eyeOff: EyeOffSvg,
  circleClose: CircleCloseSvg,
  loading: LoadingSvg,
  alertError: AlertErrorSvg,
};

export type IconName = keyof typeof iconAssets;
export const iconNames = Object.keys(iconAssets) as IconName[];
