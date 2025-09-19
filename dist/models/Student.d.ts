import { Model } from 'sequelize';
import { StudentData } from '../types';
declare class Student extends Model<StudentData> implements StudentData {
    id: number;
    user_id: number;
}
export default Student;
//# sourceMappingURL=Student.d.ts.map