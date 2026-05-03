import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateResultsTable1776602569541 implements MigrationInterface {
    name = 'CreateResultsTable1776602569541'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "results" ("id" SERIAL NOT NULL, "student_name" character varying NOT NULL, "subject" character varying NOT NULL, "marks" integer NOT NULL, "grade" character varying, CONSTRAINT "PK_e8f2a9191c61c15b627c117a678" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "results"`);
    }

}
