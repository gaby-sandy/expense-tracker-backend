
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCards1797545875367
  implements MigrationInterface {

  name = 'CreateCards1797545875367';

  public async up(
    queryRunner: QueryRunner,
  ): Promise<void> {

    await queryRunner.query(`
      CREATE TABLE "cards" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(100) NOT NULL,
        "last_four" character varying(4) NOT NULL,
        "brand" character varying(30) NOT NULL,
        "credit_limit" numeric(12,2) NOT NULL,
        "user_id" uuid NOT NULL,
        "created_at" TIMESTAMP WITH TIME ZONE
          NOT NULL DEFAULT now(),

        CONSTRAINT "CHK_168cabfefe46180badd820bb28"
          CHECK ("credit_limit" >= 0),

        CONSTRAINT "PK_5f3269634705fdff4a9935860fc"
          PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_cards_user"
      ON "cards" ("user_id")
    `);

    await queryRunner.query(`
      ALTER TABLE "cards"
      ADD CONSTRAINT "FK_1c54b595af68cc3870b651e11c9"
      FOREIGN KEY ("user_id")
      REFERENCES "users"("id")
      ON DELETE RESTRICT
      ON UPDATE NO ACTION
    `);
  }

  public async down(
    queryRunner: QueryRunner,
  ): Promise<void> {

    await queryRunner.query(`
      ALTER TABLE "cards"
      DROP CONSTRAINT "FK_1c54b595af68cc3870b651e11c9"
    `);

    await queryRunner.query(`
      DROP INDEX "public"."IDX_cards_user"
    `);

    await queryRunner.query(`
      DROP TABLE "cards"
    `);
  }
}
