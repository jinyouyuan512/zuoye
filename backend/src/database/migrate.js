require('dotenv').config();
const fs = require('fs').promises;
const path = require('path');
const { query } = require('../config/database');

async function runMigrations() {
  try {
    console.log('🔄 开始数据库迁移...');
    
    // 读取SQL文件
    const schemaPath = path.join(__dirname, '../../database/schema.sql');
    const schemaSQL = await fs.readFile(schemaPath, 'utf8');
    
    // 分割SQL语句（简单的分割，实际项目中可能需要更复杂的SQL解析器）
    const statements = schemaSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
    
    console.log(`📝 找到 ${statements.length} 个SQL语句`);
    
    // 执行每个SQL语句
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      try {
        await query(statement);
        console.log(`✅ 执行成功 (${i + 1}/${statements.length})`);
      } catch (error) {
        // 忽略"表已存在"等错误
        if (error.code === 'ER_TABLE_EXISTS_ERROR' || 
            error.code === 'ER_DUP_ENTRY' ||
            error.code === 'ER_DUP_FIELDNAME') {
          console.log(`⚠️  跳过 (${i + 1}/${statements.length}): ${error.message}`);
        } else {
          throw error;
        }
      }
    }
    
    console.log('🎉 数据库迁移完成！');
    
    // 验证表是否创建成功
    const tables = await query('SHOW TABLES');
    console.log('📊 创建的表:', tables.map(row => Object.values(row)[0]));
    
  } catch (error) {
    console.error('❌ 数据库迁移失败:', error);
    process.exit(1);
  }
}

// 如果直接运行此文件，则执行迁移
if (require.main === module) {
  runMigrations();
}

module.exports = { runMigrations };