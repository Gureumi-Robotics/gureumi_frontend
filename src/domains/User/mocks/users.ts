import type { RobotPermission } from '@/domains/User/remotes/users';

// 호기별 권한 API 연결 전까지 쓰는 목 데이터
const mockRobots = [1, 2, 3, 4, 5, 6].map((number) => ({
  robot_id: `R-0${number}`,
  robot_name: `${number}호기`,
  connected: number !== 4,
}));

// 사용자별로 조작까지 허용한 호기, 조회만 허용한 호기
const mockGrants: Record<number, { control: string[]; view: string[] }> = {
  1: { control: ['R-01', 'R-02', 'R-03', 'R-04', 'R-05', 'R-06'], view: [] },
  2: { control: ['R-01', 'R-02', 'R-03', 'R-04'], view: ['R-05', 'R-06'] },
  3: { control: ['R-01', 'R-02'], view: ['R-03'] },
  4: { control: [], view: ['R-01', 'R-02', 'R-03'] },
  5: { control: [], view: ['R-04'] },
  6: { control: [], view: [] },
};

export function getMockPermissions(userId: number): RobotPermission[] {
  const grant = mockGrants[userId] ?? { control: [], view: [] };
  return mockRobots.map((robot) => {
    const canControl = grant.control.includes(robot.robot_id);
    return {
      ...robot,
      can_view: canControl || grant.view.includes(robot.robot_id),
      can_control: canControl,
    };
  });
}
