// import mongoose from 'mongoose';

// const orderItemSchema = new mongoose.Schema({
//   product: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Product',
//     required: true
//   },
//   quantity: {
//     type: Number,
//     required: true,
//     min: 1
//   },
//   price: {
//     type: Number,
//     required: true,
//     min: 0
//   },
//   subtotal: {
//     type: Number,
//     required: true,
//     min: 0
//   }
// });

// const orderSchema = new mongoose.Schema({
//   orderNumber: {
//     type: String,
//     unique: true,
//     required: true
//   },
//   customer: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   vendor: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   items: [orderItemSchema],
//   totalAmount: {
//     type: Number,
//     required: true,
//     min: 0
//   },
//   status: {
//     type: String,
//     enum: ['pending', 'preparing', 'ready', 'picked_up', 'cancelled'],
//     default: 'pending'
//   },
//   // Document uploads
//   uploadedDocuments: [{
//     documentType: {
//       type: String,
//       enum: ['prescription', 'id_proof', 'age_verification', 'medical_certificate']
//     },
//     filePath: String,
//     originalName: String,
//     uploadedAt: {
//       type: Date,
//       default: Date.now
//     },
//     verified: {
//       type: Boolean,
//       default: false
//     },
//     verifiedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User'
//     }
//   }],
//   // Pickup details
//   scheduledPickupTime: {
//     type: Date,
//     required: true
//   },
//   actualPickupTime: Date,
//   pickupInstructions: String,
//   // Order tracking
//   statusHistory: [{
//     status: String,
//     timestamp: {
//       type: Date,
//       default: Date.now
//     },
//     updatedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User'
//     },
//     notes: String
//   }],
//   // Cancellation details
//   cancelledAt: Date,
//   cancellationReason: String,
//   cancelledBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User'
//   },
//   // Payment info
//   paymentMethod: {
//     type: String,
//     enum: ['cash_on_pickup', 'online', 'card'],
//     default: 'cash_on_pickup'
//   },
//   paymentStatus: {
//     type: String,
//     enum: ['pending', 'paid', 'refunded'],
//     default: 'pending'
//   },
//   // Ratings and feedback
//   customerRating: {
//     type: Number,
//     min: 1,
//     max: 5
//   },
//   customerFeedback: String,
//   vendorNotes: String
// }, {
//   timestamps: true
// });

// // Generate order number before saving
// orderSchema.pre('save', async function(next) {
//   if (this.isNew) {
//     const count = await mongoose.models.Order.countDocuments();
//     this.orderNumber = `VS${Date.now().toString().slice(-6)}${(count + 1).toString().padStart(3, '0')}`;
    
//     // Add initial status to history
//     this.statusHistory.push({
//       status: this.status,
//       timestamp: new Date(),
//       notes: 'Order created'
//     });
//   }
//   next();
// });

// // Check if order can be cancelled
// orderSchema.methods.canBeCancelled = function() {
//   const cancellableStatuses = ['pending', 'preparing'];
//   return cancellableStatuses.includes(this.status) && !this.cancelledAt;
// };

// // Update status with history
// orderSchema.methods.updateStatus = function(newStatus, updatedBy, notes = '') {
//   this.status = newStatus;
//   this.statusHistory.push({
//     status: newStatus,
//     timestamp: new Date(),
//     updatedBy,
//     notes
//   });
  
//   if (newStatus === 'cancelled') {
//     this.cancelledAt = new Date();
//     this.cancelledBy = updatedBy;
//   }
// };

// // Indexes
// orderSchema.index({ customer: 1, createdAt: -1 });
// orderSchema.index({ vendor: 1, createdAt: -1 });
// orderSchema.index({ orderNumber: 1 });
// orderSchema.index({ status: 1 });

// export default mongoose.model('Order', orderSchema);








// import mongoose from 'mongoose';

// const orderItemSchema = new mongoose.Schema({
//   product: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Product',
//     required: true,
//   },
//   quantity: {
//     type: Number,
//     required: true,
//     min: 1,
//   },
//   price: {
//     type: Number,
//     required: true,
//     min: 0,
//   },
//   subtotal: {
//     type: Number,
//     required: true,
//     min: 0,
//   },
// });

// const orderSchema = new mongoose.Schema(
//   {
//     orderNumber: {
//       type: String,
//       unique: true,
//       required: true,
//     },
//     customer: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//       required: true,
//     },
//     vendor: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//       required: true,
//     },
//     items: [orderItemSchema],
//     totalAmount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     status: {
//       type: String,
//       enum: ['pending', 'preparing', 'ready', 'picked_up', 'cancelled'],
//       default: 'pending',
//     },
//     // Document uploads
//     uploadedDocuments: [
//       {
//         documentType: {
//           type: String,
//           enum: ['prescription', 'id_proof', 'age_verification', 'medical_certificate'],
//         },
//         filePath: String,
//         originalName: String,
//         uploadedAt: {
//           type: Date,
//           default: Date.now,
//         },
//         verified: {
//           type: Boolean,
//           default: false,
//         },
//         verifiedBy: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: 'User',
//         },
//       },
//     ],
//     // Pickup details
//     scheduledPickupTime: {
//       type: Date,
//       required: true,
//     },
//     actualPickupTime: Date,
//     pickupInstructions: String,
//     // Order tracking
//     statusHistory: [
//       {
//         status: String,
//         timestamp: {
//           type: Date,
//           default: Date.now,
//         },
//         updatedBy: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: 'User',
//         },
//         notes: String,
//       },
//     ],
//     // Cancellation details
//     cancelledAt: Date,
//     cancellationReason: String,
//     cancelledBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//     },
//     // Payment info
//     paymentMethod: {
//       type: String,
//       enum: ['cash_on_pickup', 'online', 'card'],
//       default: 'cash_on_pickup',
//     },
//     paymentStatus: {
//       type: String,
//       enum: ['pending', 'paid', 'refunded'],
//       default: 'pending',
//     },
//     // Ratings and feedback
//     customerRating: {
//       type: Number,
//       min: 1,
//       max: 5,
//     },
//     customerFeedback: String,
//     vendorNotes: String,
//   },
//   {
//     timestamps: true,
//   }
// );

// // Generate order number before saving
// orderSchema.pre('save', async function (next) {
//   if (this.isNew) {
//     const count = await mongoose.models.Order.countDocuments();
//     this.orderNumber = `VS${Date.now().toString().slice(-6)}${(count + 1)
//       .toString()
//       .padStart(3, '0')}`;

//     // Add initial status to history
//     this.statusHistory.push({
//       status: this.status,
//       timestamp: new Date(),
//       notes: 'Order created',
//     });
//   }
//   next();
// });

// // Check if order can be cancelled
// orderSchema.methods.canBeCancelled = function () {
//   const cancellableStatuses = ['pending', 'preparing'];
//   return cancellableStatuses.includes(this.status) && !this.cancelledAt;
// };

// // Update status with history
// orderSchema.methods.updateStatus = function (newStatus, updatedBy, notes = '') {
//   this.status = newStatus;
//   this.statusHistory.push({
//     status: newStatus,
//     timestamp: new Date(),
//     updatedBy,
//     notes,
//   });

//   if (newStatus === 'cancelled') {
//     this.cancelledAt = new Date();
//     this.cancelledBy = updatedBy;
//   }
// };

// // Indexes
// orderSchema.index({ customer: 1, createdAt: -1 });
// orderSchema.index({ vendor: 1, createdAt: -1 });
// orderSchema.index({ orderNumber: 1 });
// orderSchema.index({ status: 1 });

// export default mongoose.model('Order', orderSchema);











import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  subtotal: {
    type: Number,
    required: true,
    min: 0,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [orderItemSchema],
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'ready', 'picked_up', 'cancelled'],
      default: 'pending',
    },
    // Document uploads
    uploadedDocuments: [
      {
        documentType: {
          type: String,
          enum: ['prescription', 'id_proof', 'age_verification', 'medical_certificate'],
        },
        filePath: String,
        originalName: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
        verified: {
          type: Boolean,
          default: false,
        },
        verifiedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
      },
    ],
    // Pickup details
    scheduledPickupTime: {
      type: Date,
      required: true,
    },
    actualPickupTime: Date,
    pickupInstructions: String,
    // Order tracking
    statusHistory: [
      {
        status: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
        updatedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        notes: String,
      },
    ],
    // Cancellation details
    cancelledAt: Date,
    cancellationReason: String,
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    // Payment info
    paymentMethod: {
      type: String,
      enum: ['cash_on_pickup', 'online', 'card'],
      default: 'cash_on_pickup',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded'],
      default: 'pending',
    },
    // Ratings and feedback
    customerRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    customerFeedback: String,
    vendorNotes: String,
  },
  {
    timestamps: true,
  }
);

// Generate order number before saving
orderSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.models.Order.countDocuments();
    this.orderNumber = `VS${Date.now().toString().slice(-6)}${(count + 1)
      .toString()
      .padStart(3, '0')}`;

    // Add initial status to history
    this.statusHistory.push({
      status: this.status,
      timestamp: new Date(),
      notes: 'Order created',
    });
  }
  next();
});

// Check if order can be cancelled
orderSchema.methods.canBeCancelled = function () {
  const cancellableStatuses = ['pending', 'preparing'];
  return cancellableStatuses.includes(this.status) && !this.cancelledAt;
};

// Update status with history
orderSchema.methods.updateStatus = function (newStatus, updatedBy, notes = '') {
  this.status = newStatus;
  this.statusHistory.push({
    status: newStatus,
    timestamp: new Date(),
    updatedBy,
    notes,
  });

  if (newStatus === 'cancelled') {
    this.cancelledAt = new Date();
    this.cancelledBy = updatedBy;
  }
};

// Indexes
orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ vendor: 1, createdAt: -1 });
// Removed duplicate index on orderNumber
orderSchema.index({ status: 1 });

export default mongoose.model('Order', orderSchema);
