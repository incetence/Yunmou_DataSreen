import type { DashboardOverview } from "@/modules/dashboard/types/dashboard";

export function getDashboardOverviewMockData(): DashboardOverview {
  return {
    title: "云眸数据大屏",
    subtitle: "面向城市视频物联场景的实时感知与联动指挥中心",
    metrics: [
      { key: "devices", title: "在线设备", value: 12840, unit: "台", trend: 6.4 },
      { key: "alerts", title: "今日预警", value: 286, unit: "条", trend: -3.1 },
      { key: "videos", title: "视频巡检", value: 9520, unit: "次", trend: 9.8 },
      { key: "coverage", title: "区域覆盖", value: 96, unit: "%", trend: 1.2 }
    ],
    trend: [
      { label: "周一", value: 132 },
      { label: "周二", value: 168 },
      { label: "周三", value: 154 },
      { label: "周四", value: 201 },
      { label: "周五", value: 176 },
      { label: "周六", value: 245 },
      { label: "周日", value: 286 }
    ],
    cities: [
      { city: "杭州", devices: 3200, alerts: 39 },
      { city: "宁波", devices: 2180, alerts: 26 },
      { city: "温州", devices: 1960, alerts: 31 },
      { city: "绍兴", devices: 1480, alerts: 18 },
      { city: "嘉兴", devices: 1210, alerts: 14 }
    ],
    events: [
      {
        id: "evt-001",
        title: "东部枢纽摄像头异常离线",
        location: "杭州 钱江新城",
        level: "高",
        time: "14:08",
        status: "已派发处置"
      },
      {
        id: "evt-002",
        title: "夜间人流聚集预警触发",
        location: "宁波 东部新城",
        level: "中",
        time: "13:42",
        status: "持续跟踪"
      },
      {
        id: "evt-003",
        title: "设备巡检任务超时",
        location: "温州 龙湾区",
        level: "低",
        time: "12:57",
        status: "待补检"
      }
    ],
    network: [
      { label: "主链路可用率", value: "99.98%", hint: "近24小时核心链路稳定" },
      { label: "边缘节点延迟", value: "18ms", hint: "视频流回传处于优良区间" },
      { label: "联动工单闭环率", value: "93.6%", hint: "较上周提升 2.4%" }
    ],
    deviceTypes: [
      { name: "摄像头", value: 5400 },
      { name: "卡口", value: 2600 },
      { name: "门禁", value: 1880 },
      { name: "传感器", value: 2960 }
    ],
    categoryStats: [
      { name: "视频巡检", value: 68 },
      { name: "治安布控", value: 54 },
      { name: "重点场所", value: 73 },
      { name: "交通枢纽", value: 61 },
      { name: "园区联动", value: 48 }
    ],
    capabilityRadar: [
      { name: "实时接入", value: 88, max: 100 },
      { name: "智能识别", value: 79, max: 100 },
      { name: "联动处置", value: 84, max: 100 },
      { name: "运维稳定", value: 91, max: 100 },
      { name: "研判辅助", value: 76, max: 100 }
    ],
    mapNodes: [
      { city: "嘉兴", x: 34, y: 23, value: "1,210", trend: "+3%" },
      { city: "杭州", x: 42, y: 33, value: "3,200", trend: "+12%" },
      { city: "绍兴", x: 54, y: 38, value: "1,480", trend: "+4%" },
      { city: "宁波", x: 73, y: 47, value: "2,180", trend: "+7%" },
      { city: "温州", x: 49, y: 75, value: "1,960", trend: "+5%" }
    ]
  };
}
