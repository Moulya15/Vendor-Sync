import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: ['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other']
  },
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  stock: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  images: [{
    type: String // File paths
  }],
  // Product specifications
  specifications: {
    weight: String,
    dimensions: String,
    brand: String,
    model: String,
    color: String
  },
  // Pharmacy specific fields
  requiresPrescription: {
    type: Boolean,
    default: false
  },
  expiryDate: {
    type: Date,
    required: function() { 
      return this.category === 'pharmacy' || this.category === 'grocery'; 
    }
  },
  // Document requirements
  documentsRequired: [{
    type: String,
    enum: ['prescription', 'id_proof', 'age_verification', 'medical_certificate']
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  // SEO and search
  tags: [String],
  searchKeywords: [String]
}, {
  timestamps: true
});

// Index for text search
productSchema.index({ 
  name: 'text', 
  description: 'text', 
  tags: 'text',
  searchKeywords: 'text' 
});

// Index for filtering
productSchema.index({ category: 1, vendor: 1, isActive: 1 });
productSchema.index({ price: 1 });
productSchema.index({ createdAt: -1 });

// Virtual for availability
productSchema.virtual('isAvailable').get(function() {
  if (!this.isActive) return false;
  if (this.stock <= 0) return false;
  if (this.expiryDate && this.expiryDate < new Date()) return false;
  return true;
});

// Ensure virtual fields are serialized
productSchema.set('toJSON', { virtuals: true });

export default mongoose.model('Product', productSchema);
