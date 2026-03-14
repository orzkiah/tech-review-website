import { Pool } from 'pg';
declare const pool: Pool;
export default pool;
export declare const connectDB: () => Promise<void>;
export declare const query: (text: string, params?: any[]) => Promise<any>;
//# sourceMappingURL=connection.d.ts.map