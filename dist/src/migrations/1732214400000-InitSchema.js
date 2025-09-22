"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitSchema1732214400000 = void 0;
const typeorm_1 = require("typeorm");
class InitSchema1732214400000 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: 'users',
            columns: [
                { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                { name: 'email', type: 'varchar', isUnique: true },
                { name: 'password', type: 'varchar' },
                { name: 'name', type: 'varchar' },
                { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
            ],
        }), true);
        await queryRunner.createTable(new typeorm_1.Table({
            name: 'tasks',
            columns: [
                { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                { name: 'title', type: 'varchar' },
                { name: 'description', type: 'varchar', isNullable: true },
                { name: 'done', type: 'boolean', default: false },
                { name: 'userId', type: 'int' },
                { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
            ],
        }), true);
        await queryRunner.createForeignKey('tasks', new typeorm_1.TableForeignKey({
            columnNames: ['userId'],
            referencedTableName: 'users',
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE',
        }));
    }
    async down(queryRunner) {
        const table = await queryRunner.getTable('tasks');
        const fk = table?.foreignKeys.find(f => f.columnNames.includes('userId'));
        if (fk) {
            await queryRunner.dropForeignKey('tasks', fk);
        }
        await queryRunner.dropTable('tasks');
        await queryRunner.dropTable('users');
    }
}
exports.InitSchema1732214400000 = InitSchema1732214400000;
//# sourceMappingURL=1732214400000-InitSchema.js.map