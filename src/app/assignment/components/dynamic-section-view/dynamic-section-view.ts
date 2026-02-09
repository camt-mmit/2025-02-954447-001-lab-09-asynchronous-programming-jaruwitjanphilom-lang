import { DecimalPipe } from '@angular/common';
// บรรทัดนี้สำคัญมาก ห้ามหายครับ
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DynamicSection } from '../../types';

@Component({
  selector: 'app-dynamic-section-view',
  imports: [DecimalPipe],
  templateUrl: './dynamic-section-view.html',
  styleUrl: './dynamic-section-view.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicSectionView {
  readonly data = input.required<DynamicSection>();

  // คำนวณผลรวมของแต่ละ Section
  protected getSum(section: readonly number[]): number {
    return section.reduce((sum, current) => sum + current, 0);
  }
}
