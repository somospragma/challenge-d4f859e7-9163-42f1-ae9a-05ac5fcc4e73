import { Controller, Get } from '@nestjs/common';
import { FunctionalityService } from '../application/functionalityService';
import { Observable } from 'rxjs';

@Controller('functionality')
export class ReactiveEndpoint {
  constructor(private readonly functionalityService: FunctionalityService) {}

  @Get()
  processData(): Observable<string> {
    return this.functionalityService.processData(['hello', 'world']);
  }
}