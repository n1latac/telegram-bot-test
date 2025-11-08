import { Column, DataType, Table } from 'sequelize-typescript';
import { RequestStatus } from '../../enum';

@Table({
  tableName: 'requests',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Request {
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  text: string;

  @Column({
    type: DataType.TEXT,
    values: Object.values(RequestStatus),
    allowNull: true,
  })
  status: RequestStatus;
}
