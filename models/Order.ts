import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  title: string;
  clientName: string;
  logo: string;
  orderId: string;
  assignedTo: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema: Schema = new Schema({
  title: { type: String, required: true },
  clientName: { type: String, required: true },
  logo: { type: String, default: '' },
  orderId: { type: String, required: true, unique: true },
  assignedTo: { type: String, required: true },
  status: { type: String, required: true, default: 'In Progress' },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
