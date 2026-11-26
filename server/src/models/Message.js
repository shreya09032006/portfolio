import mongoose from 'mongoose'

// Used by the "Message" (contact) section we'll build next
const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    body: { type: String, required: true, trim: true, maxlength: 4000 },
  },
  { timestamps: true },
)

export default mongoose.model('Message', messageSchema)
