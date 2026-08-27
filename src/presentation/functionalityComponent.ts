import { Component } from '@angular/core';
import { FunctionalityService } from '../application/functionalityService';

@Component({
  selector: 'app-functionality',
  template: `<p>Resultado: {{ result }}</p>`,
})
export class FunctionalityComponent {
  result: string = '';

  constructor(private functionalityService: FunctionalityService) {}

  ngOnInit() {
    this.functionalityService.processData(['hello', 'world']).subscribe(result => {
      this.result = result;
    });
  }
}