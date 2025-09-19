import { Model } from 'sequelize';
import { TeacherData } from '../types';
declare class Teacher extends Model<TeacherData> implements TeacherData {
    id: number;
    user_id: number;
}
export default Teacher;
//# sourceMappingURL=Teacher.d.ts.map