import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service';

@Injectable()
export class AppService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getHello() {
    const result = await this.databaseService.query(
      'SELECT 1 + 1 AS resultado',
    );
    return {
      message: 'API funcionando correctamente',
      database: result,
    };
  }
}
