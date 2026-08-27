export interface Functionality {
  processData(data: string[]): Observable<string>;
}

@Injectable()
export class FunctionalityImpl implements Functionality {
  processData(data: string[]): Observable<string> {
    return of(data.map(item => item.toUpperCase()).join(' '));
  }
}