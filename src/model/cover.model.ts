import mongoose, { Schema } from "mongoose";
export interface CoverType extends Document {
  coverColor: string;
  frontTextHeading: string;
  frontSubHeading: string;
  spineText: string;
  textColor: string;
  _id: string;
}

const coverSchema = new Schema({
  coverColor: {
    type: String,
    required: true,
  },
  frontTextHeading: {
    type: String,
    required: true,
  },
  frontSubHeading: {
    type: String,
    required: true,
  },
  spineText: {
    type: String,
    required: true,
  },
  textColor: {
    type: String,
    required: true,
  },
});

const Cover =
  (mongoose.models.Cover as mongoose.Model<CoverType>) ||
  mongoose.model<CoverType>("Cover", coverSchema);
export default Cover;
