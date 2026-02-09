import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, model } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { createSection } from '../../helpers';
import { DynamicSection } from '../../types';

@Component({
  selector: 'app-dynamic-section-form',
  imports: [FormField, DecimalPipe],
  templateUrl: './dynamic-section-form.html',
  styleUrl: './dynamic-section-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicSectionForm {
  // data คือ Signal หลักที่เราจะแก้ไข
  readonly data = model.required<DynamicSection>();

  // form ใช้สำหรับ binding กับ input ใน html เท่านั้น
  protected readonly form = form(this.data);

  protected sums = computed(() => {
    return this.data().map((section) =>
      section.reduce((sum, curr) => sum + (Number(curr) || 0), 0),
    );
  });

  addSection() {
    // แก้ไข: ใช้ this.data.update แทน this.form.value.update
    this.data.update((sections) => [...sections, createSection()]);
  }

  removeSection(index: number) {
    // แก้ไข: ใช้ this.data.update
    this.data.update((sections) => sections.filter((_, i) => i !== index));
  }

  addNumber(sectionIndex: number) {
    // แก้ไข: ใช้ this.data.update
    this.data.update((sections) =>
      sections.map((sec, i) => (i === sectionIndex ? [...sec, 0] : sec)),
    );
  }

  removeNumber(sectionIndex: number, numberIndex: number) {
    // แก้ไข: ใช้ this.data.update
    this.data.update((sections) =>
      sections.map((sec, i) =>
        i === sectionIndex ? sec.filter((_, ni) => ni !== numberIndex) : sec,
      ),
    );
  }
}
