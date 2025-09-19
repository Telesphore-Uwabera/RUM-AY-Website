// Script to fix production registration issues
import mongoose from 'mongoose';
import Event from './models/Event.js';
import Registration from './models/Registration.js';

// Connect to production MongoDB
const connectDB = async () => {
  try {
    // You'll need to replace this with your actual production MongoDB URI
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://your-production-connection-string';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected to production');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const fixProductionRegistration = async () => {
  try {
    await connectDB();
    
    console.log('🔍 Checking production database...');
    
    // Check if the event exists
    const event = await Event.findById('68cbb18649aa5e55a7e65bbd');
    if (!event) {
      console.log('❌ Event not found, creating it...');
      
      // Create the event with the exact ID from the frontend
      const eventData = {
        _id: new mongoose.Types.ObjectId('68cbb18649aa5e55a7e65bbd'),
        title: "UMUNSI MUKURU W'ABARONDABUKANDA KU ISI (World's Pathfinder Day)",
        description: "The theme for World Pathfinder Day 2025 is \"Pathfinders on Purpose,\" which coincides with the 75th anniversary of the Pathfinder ministry. The celebration emphasizes living intentionally for Christ and others, standing out through service and faith in a world of confusion.",
        shortDescription: "The theme for World Pathfinder Day 2025 is \"Pathfinders on Purpose,\" which coincides with the 75th anniversary of the Pathfinder ministry.",
        eventType: "Conference",
        startDate: new Date('2025-09-19'),
        endDate: new Date('2025-09-20'),
        startTime: "17:30",
        endTime: "18:00",
        location: {
          name: "Rwanda Union Mission HQ",
          address: "Umutako Plaza, KN 3 Ave, Kigali",
          city: "Kigali"
        },
        organizer: {
          name: "RUM",
          email: "manizabayopatience08@gmail.com",
          phone: "+250780770311"
        },
        requiresRegistration: true,
        capacity: 492000,
        registeredCount: 0,
        registrationFee: {
          amount: 0,
          currency: "RWF",
          includes: []
        },
        requirements: [],
        images: [{
          url: "https://res.cloudinary.com/dnlatyl5z/image/upload/v1758179717/ay-rwanda/events/otcnqln95wup4fpqg06y.jpg",
          publicId: "ay-rwanda/events/otcnqln95wup4fpqg06y",
          isMain: true
        }],
        documents: [],
        tags: [],
        targetAudience: "All Youth",
        isOnline: false,
        onlineLink: "",
        isActive: true,
        isFeatured: true,
        status: "Published",
        views: 6,
        createdBy: new mongoose.Types.ObjectId(),
        agenda: [],
        speakers: []
      };

      const newEvent = new Event(eventData);
      await newEvent.save();
      console.log('✅ Event created successfully!');
    } else {
      console.log('✅ Event exists:', event.title);
    }
    
    // Test registration creation
    console.log('🧪 Testing registration creation...');
    const testRegistration = new Registration({
      event: '68cbb18649aa5e55a7e65bbd',
      user: null,
      registrationData: {
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+250780770311',
        age: 25,
        gender: 'Male',
        club: 'None',
        emergencyContact: {
          name: 'Emergency Contact',
          phone: '+250780770311',
          relationship: 'Emergency Contact'
        },
        medicalInfo: {
          dietaryRestrictions: 'None',
          conditions: 'None'
        },
        specialRequests: 'None'
      },
      status: 'Pending',
      paymentStatus: 'Pending',
      paymentAmount: 0,
      createdBy: null
    });
    
    await testRegistration.save();
    console.log('✅ Test registration created successfully!');
    
    // Clean up test registration
    await Registration.findByIdAndDelete(testRegistration._id);
    console.log('🧹 Test registration cleaned up');
    
    console.log('🎉 Production registration system is working!');
    
  } catch (error) {
    console.error('❌ Error fixing production registration:', error);
    console.error('Error details:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

fixProductionRegistration();
