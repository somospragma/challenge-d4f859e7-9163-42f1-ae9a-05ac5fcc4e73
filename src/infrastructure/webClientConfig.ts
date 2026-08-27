import { HttpClientModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

@Module({
  imports: [HttpClientModule],
})
export class WebClientConfig {}