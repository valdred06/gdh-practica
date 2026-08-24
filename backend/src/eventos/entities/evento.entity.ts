import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  AllowNull,
  Default,
} from 'sequelize-typescript';

@Table({
  tableName: 'eventos',
  timestamps: false,
})
export class Evento extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column(DataType.STRING(150))
  declare titulo: string;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare descripcion: string | null;

  @AllowNull(false)
  @Column(DataType.DATE)
  declare fecha: Date;

  @AllowNull(false)
  @Column(DataType.STRING(150))
  declare ubicacion: string;

  @AllowNull(false)
  @Default(0)
  @Column(DataType.DECIMAL(10, 2))
  declare precio: number;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  declare publicado: boolean;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare organizador_id: number;

  @AllowNull(false)
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  declare created_at: Date;

  @AllowNull(false)
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  declare updated_at: Date;
}
