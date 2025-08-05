const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(morgan('combined'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection (using in-memory fallback for demo)
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('MongoDB connected successfully');
    } else {
      console.log('MongoDB URI not provided, using in-memory storage for demo');
    }
  } catch (error) {
    console.error('MongoDB connection error:', error);
    console.log('Continuing with in-memory storage for demo');
  }
};

// In-memory storage for demo purposes
let users = [];
let plans = [
  {
    id: 'basic',
    name: 'Basic Plan',
    nameHi: 'बेसिक प्लान',
    coverage: 50000,
    premium: 2000,
    benefits: [
      'Natural disaster coverage',
      'Crop loss protection', 
      'Basic support'
    ],
    benefitsHi: [
      'प्राकृतिक आपदा कवरेज',
      'फसल नुकसान',
      'बेसिक सहायता'
    ]
  },
  {
    id: 'advanced',
    name: 'Advanced Plan',
    nameHi: 'एडवांस प्लान',
    coverage: 150000,
    premium: 5000,
    benefits: [
      'Natural disaster coverage',
      'Crop loss protection',
      'Equipment protection',
      '24/7 support'
    ],
    benefitsHi: [
      'प्राकृतिक आपदा कवरेज',
      'फसल नुकसान',
      'उपकरण सुरक्षा',
      '24/7 सहायता'
    ]
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    nameHi: 'प्रीमियम प्लान',
    coverage: 300000,
    premium: 8000,
    benefits: [
      'Comprehensive coverage',
      'Family protection',
      'Priority support',
      'Financial advice'
    ],
    benefitsHi: [
      'संपूर्ण कवरेज',
      'परिवार सुरक्षा',
      'प्राथमिकता सहायता',
      'वित्तीय सलाह'
    ]
  }
];
let selectedPlans = [];
let legacyKit = {
  items: [
    {
      id: 1,
      type: 'document',
      title: 'Insurance Certificate',
      titleHi: 'बीमा प्रमाणपत्र',
      description: 'Your insurance certificate and policy document',
      descriptionHi: 'आपका बीमा प्रमाणपत्र और नीति दस्तावेज'
    },
    {
      id: 2,
      type: 'story',
      title: 'Success Story',
      titleHi: 'सफल किसान की कहानी',
      description: 'Success story of farmer Ram Kishan',
      descriptionHi: 'राम किसान जी की सफलता की कहानी'
    },
    {
      id: 3,
      type: 'guide',
      title: 'Claim Process Guide',
      titleHi: 'क्लेम प्रक्रिया गाइड',
      description: 'How to claim - easy steps',
      descriptionHi: 'क्लेम कैसे करें - आसान चरण'
    },
    {
      id: 4,
      type: 'contact',
      title: 'Support Contacts',
      titleHi: 'सहायता संपर्क',
      description: '24/7 helpline and local office',
      descriptionHi: '24/7 हेल्पलाइन और स्थानीय कार्यालय'
    }
  ]
};

// API Routes

// Register User
app.post('/api/register-user', (req, res) => {
  try {
    const { name, age, landSize, income, language } = req.body;
    
    // Validate required fields
    if (!name || !age || !landSize || !income) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }
    
    // Create user object
    const user = {
      id: Date.now().toString(),
      name,
      age: parseInt(age),
      landSize: parseFloat(landSize),
      income,
      language: language || 'en',
      createdAt: new Date(),
      status: 'registered'
    };
    
    // Store user (in memory for demo)
    users.push(user);
    
    console.log('User registered:', user);
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user.id,
        name: user.name,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get Plans
app.get('/api/plans', (req, res) => {
  try {
    const { language } = req.query;
    
    // Return plans with appropriate language
    const localizedPlans = plans.map(plan => ({
      id: plan.id,
      name: language === 'hi' ? plan.nameHi : plan.name,
      coverage: `₹${plan.coverage.toLocaleString()}`,
      premium: `₹${plan.premium.toLocaleString()}${language === 'hi' ? '/वर्ष' : '/year'}`,
      benefits: language === 'hi' ? plan.benefitsHi : plan.benefits
    }));
    
    res.json({
      success: true,
      plans: localizedPlans
    });
  } catch (error) {
    console.error('Get plans error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Select Plan
app.post('/api/select-plan', (req, res) => {
  try {
    const { userId, planId, userData } = req.body;
    
    if (!planId) {
      return res.status(400).json({
        success: false,
        message: 'Plan ID is required'
      });
    }
    
    // Find the plan
    const selectedPlan = plans.find(plan => plan.id === planId);
    if (!selectedPlan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }
    
    // Create plan selection record
    const planSelection = {
      id: Date.now().toString(),
      userId: userId || 'demo-user',
      planId,
      planName: selectedPlan.name,
      userData,
      selectedAt: new Date(),
      status: 'selected',
      policyNumber: `FS360-${Date.now().toString().slice(-8)}`
    };
    
    selectedPlans.push(planSelection);
    
    console.log('Plan selected:', planSelection);
    
    res.json({
      success: true,
      message: 'Plan selected successfully',
      selection: {
        id: planSelection.id,
        planName: planSelection.planName,
        policyNumber: planSelection.policyNumber,
        status: planSelection.status
      }
    });
  } catch (error) {
    console.error('Plan selection error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get Legacy Kit Preview
app.get('/api/legacy-kit-preview', (req, res) => {
  try {
    const { language } = req.query;
    
    // Return legacy kit with appropriate language
    const localizedItems = legacyKit.items.map(item => ({
      id: item.id,
      type: item.type,
      title: language === 'hi' ? item.titleHi : item.title,
      description: language === 'hi' ? item.descriptionHi : item.description
    }));
    
    res.json({
      success: true,
      legacyKit: {
        items: localizedItems
      }
    });
  } catch (error) {
    console.error('Legacy kit error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'FarmSuraksha 360 API is running',
    timestamp: new Date(),
    stats: {
      users: users.length,
      plans: plans.length,
      selectedPlans: selectedPlans.length
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`🚀 FarmSuraksha 360 API Server running on port ${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🌾 Ready to serve farmers with insurance enrollment!`);
  });
};

startServer().catch(console.error);