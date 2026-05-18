export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: 'admin' | 'user';
  joinDate: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  founded: number;
  studentCount: number;
  lat: number;
  lng: number;
}

export interface SalesRecord {
  id: string;
  schoolId: string;
  date: string;
  employeeName: string;
  content: string;
  status: '提案中' | '採用' | '失注';
}

export const mockEmployees: Employee[] = [
  { id: '1', name: 'システム 管理者', email: 'admin@example.com', department: 'システム部', role: 'admin', joinDate: '2020-04-01' },
  { id: '2', name: '山田 太郎', email: 'user1@example.com', department: '第一営業部', role: 'user', joinDate: '2021-04-01' },
  { id: '3', name: '佐藤 花子', email: 'user2@example.com', department: '第一営業部', role: 'user', joinDate: '2022-04-01' },
  { id: '4', name: '鈴木 一郎', email: 'user3@example.com', department: '第二営業部', role: 'user', joinDate: '2019-10-01' },
  { id: '5', name: '高橋 次郎', email: 'user4@example.com', department: '第二営業部', role: 'user', joinDate: '2023-04-01' },
  { id: '6', name: '田中 三郎', email: 'user5@example.com', department: '第三営業部', role: 'user', joinDate: '2024-04-01' },
];

export const mockSchools: School[] = [
  { id: 's1', name: '千代田第一高等学校', address: '東京都千代田区1-1-1', founded: 1950, studentCount: 850, lat: 35.6812, lng: 139.7671 },
  { id: 's2', name: '新宿西高等学校', address: '東京都新宿区2-2-2', founded: 1965, studentCount: 1200, lat: 35.6909, lng: 139.7002 },
  { id: 's3', name: '渋谷南中学校', address: '東京都渋谷区3-3-3', founded: 1970, studentCount: 600, lat: 35.6580, lng: 139.7016 },
  { id: 's4', name: '港東小学校', address: '東京都港区4-4-4', founded: 1980, studentCount: 400, lat: 35.6585, lng: 139.7454 },
  { id: 's5', name: '文京北学園', address: '東京都文京区5-5-5', founded: 1940, studentCount: 1500, lat: 35.7073, lng: 139.7528 },
  { id: 's6', name: '品川総合科学高校', address: '東京都品川区6-6-6', founded: 1995, studentCount: 900, lat: 35.6092, lng: 139.7302 },
  { id: 's7', name: '目黒国際中学校', address: '東京都目黒区7-7-7', founded: 2005, studentCount: 500, lat: 35.6339, lng: 139.7156 },
  { id: 's8', name: '世田谷みどりの学校', address: '東京都世田谷区8-8-8', founded: 1988, studentCount: 1100, lat: 35.6465, lng: 139.6532 },
  { id: 's9', name: '中野中央学院', address: '東京都中野区9-9-9', founded: 1960, studentCount: 750, lat: 35.7073, lng: 139.6638 },
  { id: 's10', name: '杉並緑風高校', address: '東京都杉並区10-10-10', founded: 1975, studentCount: 950, lat: 35.6994, lng: 139.6355 },
];

export const mockSalesRecords: SalesRecord[] = [
  { id: 'r1', schoolId: 's1', date: '2023-11-01', employeeName: '山田 太郎', content: '来年度の数学教科書の提案。前向きな返答。', status: '提案中' },
  { id: 'r2', schoolId: 's1', date: '2023-12-15', employeeName: '山田 太郎', content: '見本誌を持参して説明。他社と比較検討中とのこと。', status: '提案中' },
  { id: 'r3', schoolId: 's2', date: '2023-10-20', employeeName: '佐藤 花子', content: '英語教科書の採用決定。', status: '採用' },
  { id: 'r4', schoolId: 's3', date: '2023-09-05', employeeName: '鈴木 一郎', content: '理科教科書の提案を実施。予算の都合で見送り。', status: '失注' },
  { id: 'r5', schoolId: 's5', date: '2024-01-10', employeeName: '高橋 次郎', content: '新学習指導要領対応の歴史教科書について説明会を実施。', status: '提案中' },
];
