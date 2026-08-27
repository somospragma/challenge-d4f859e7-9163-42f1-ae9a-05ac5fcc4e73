import { Injectable } from '@nestjs/common';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable()
export class ErrorHandling {
  handleError<T>(operation = 'operation', result?: T) {
    return (source: Observable<T>) =>
      source.pipe(
        catchError(error => {
          console.error(`${operation} failed: ${error.message}`);
          return throwError(() => new Error('Something went wrong!'));
        })
      );
  }
}