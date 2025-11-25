import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';
import { User } from './auth/entities/user.entity';
import { Event } from './events/entities/event.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'calendar.db',
      entities: [User, Event],
      synchronize: true,
    }),
    AuthModule,
    EventsModule,
  ],
})
export class AppModule {}

