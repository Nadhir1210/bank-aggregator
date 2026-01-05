import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
  },
  description: {
    type: String,
    default: null,
  },
  color: {
    type: String,
    default: '#3498db',
    match: [/^#[0-9A-F]{6}$/i, 'Please provide a valid hex color'],
  },
  icon: {
    type: String,
    default: 'folder',
  },
  isDefault: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Default categories
categorySchema.statics.createDefaultCategories = async function (userId) {
  const defaultCategories = [
    { userId, name: 'Alimentation', color: '#e74c3c', icon: 'utensils' },
    { userId, name: 'Transport', color: '#f39c12', icon: 'car' },
    { userId, name: 'Logement', color: '#9b59b6', icon: 'home' },
    { userId, name: 'Santé', color: '#1abc9c', icon: 'heart' },
    { userId, name: 'Divertissement', color: '#3498db', icon: 'film' },
    { userId, name: 'Revenu', color: '#27ae60', icon: 'coins' },
    { userId, name: 'Autres', color: '#95a5a6', icon: 'tag' },
  ];

  return await this.insertMany(defaultCategories);
};

const Category = mongoose.model('Category', categorySchema);

export default Category;
