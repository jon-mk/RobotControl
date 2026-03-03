
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  POINTS_MGMT = 'POINTS_MGMT',
  POINT_EDIT = 'POINT_EDIT',
  PLANS_MGMT = 'PLANS_MGMT',
  PLAN_EDIT = 'PLAN_EDIT',
  WORK_ORDERS = 'WORK_ORDERS',
  WORK_ORDER_DETAIL = 'WORK_ORDER_DETAIL',
  ALARM_LIST = 'ALARM_LIST',
  ROBOT_CONFIG = 'ROBOT_CONFIG',
  MAP_DISPLAY = 'MAP_DISPLAY',
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface InspectionPoint {
  id: string;
  name: string;
  type: string;
  location: string;
  inspectionType: string;
  mode: string;
  coords: string;
  status: boolean;
  description?: string;
}

export interface InspectionPlan {
  id: string;
  name: string;
  type: string;
  cycle: string;
  pointCount: number;
  robot: string;
  nextRun: string;
  status: boolean;
}

export interface WorkOrder {
  id: string;
  name: string;
  type: string;
  method: string;
  status: '已完成' | '巡检中' | '已中断' | '待执行' | '已取消';
  progress: number;
  time: string;
  robot: string;
  interruptedPointId?: string;
}

export interface Alarm {
  id: string;
  name: string;
  location: string;
  time: string;
  level: '重要' | '紧急' | '提示';
  verifyStatus: '未校核' | '已校核';
  orderId: string;
  processStatus: '未处理' | '已处理';
  remark: string;
}

export interface HardwareModule {
  id?: string;
  name: string;
  type: 'standard' | 'custom';
  status: 'OK' | 'ERROR' | 'CHECKING' | 'PENDING' | 'OFFLINE';
  value?: string | number;
  lastCheck: string;
  icon?: string;
  protocol?: string; // 仅自定义模组使用：串口/网口等
}

export interface Robot {
  id: string;
  name: string;
  url: string;
  online: boolean;
  cameraIp: string;
  cameraPort: string;
  sensorPort: string;
  filePort: string;
  previewPort: string;
  normalSpeed: string;
  climbingSpeed: string;
  obstacleSpeed: string;
  battery: string;
  isInspecting: boolean;
  lastOnlineTime?: string;
  hardwareInfo?: {
    serialNumber: string;
    model: string;
    manufacturer: string;
    productionDate: string;
    firmwareVersion: string;
    hardwareVersion: string;
  };
  modules: HardwareModule[];
  telemetry?: {
    cpuTemp: number;
    speed: number;
    signal: number;
    orientation: number;
    currentLoad: string;
  }
}
