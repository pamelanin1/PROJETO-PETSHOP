import { Test, TestingModule } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import expressEjsLayouts from 'express-ejs-layouts';
import { join } from 'node:path';
import { AppModule } from './../src/app.module';
import { DATABASE_SOURCE } from './../src/config/constants/database-source';

describe('AppController (e2e)', () => {
  let app: NestExpressApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).overrideProvider(DATABASE_SOURCE).useValue({}).compile();

    app = moduleFixture.createNestApplication<NestExpressApplication>();
    app.setBaseViewsDir(join(__dirname, '..', 'views'));
    app.setViewEngine('ejs');
    app.use(expressEjsLayouts);
    app.set('layout', 'layouts/main');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ (GET)', async () => {
    await request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect(/P&amp;M Patinhas/);
  });
});
