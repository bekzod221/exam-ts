import { Model } from 'sequelize';
import { GroupStudentData } from '../types';
declare class GroupStudent extends Model<GroupStudentData> implements GroupStudentData {
    student_id: number;
    group_id: number;
}
export default GroupStudent;
//# sourceMappingURL=GroupStudent.d.ts.map