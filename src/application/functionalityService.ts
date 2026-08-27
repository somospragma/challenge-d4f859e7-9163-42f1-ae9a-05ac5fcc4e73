import { Injectable } from '@nestjs/common';
import { Functionality } from '../domain/functionality';

@Injectable()
export class FunctionalityService {
  constructor(private readonly functionality: Functionality) {}

  processData(data: string[]): Observable<string> {
    return this.functionality.processData(data);
  }
}