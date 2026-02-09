import { DynamicSection } from './types';

export function createSection(): number[] {
  return [0]; // สร้าง Section ใหม่พร้อมตัวเลขเริ่มต้น 0
}

export function createData(): DynamicSection {
  return [[500, 600, 700], [123456]]; // ข้อมูลเริ่มต้นตามตัวอย่างใน Lab
}
