import mongoose from 'mongoose';
import User from '../models/User.js';
import Event from '../models/Event.js';
import Announcement from '../models/Announcement.js';
import Devotion from '../models/Devotion.js';
import Verse from '../models/Verse.js';
import Club from '../models/Club.js';
import Registration from '../models/Registration.js';
import Contact from '../models/Contact.js';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const initializeCollections = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get admin user
    const adminUser = await User.findOne({ email: 'telesphore91073@gmail.com' });
    if (!adminUser) {
      console.log('Admin user not found. Please create admin user first.');
      return;
    }

    console.log('Initializing collections...');

    // 1. Create Clubs
    console.log('Creating clubs...');
    const clubs = [
      {
        name: 'Adventurers',
        description: 'A club for children ages 6-9, focusing on character development, nature appreciation, and basic life skills through fun activities and adventures.',
        mission: 'To help children develop a love for God, nature, and service while building character and friendships.',
        vision: 'To raise a generation of children who love God and serve others with joy.',
        ageRange: { min: 6, max: 9 },
        requirements: ['Age 6-9', 'Parental consent', 'Medical clearance'],
        activities: ['Nature walks', 'Craft making', 'Story time', 'Singing', 'Games'],
        benefits: ['Character development', 'Friendship building', 'Nature appreciation', 'Basic life skills'],
        meetingSchedule: {
          frequency: 'Weekly',
          day: 'Saturday',
          time: '9:00 AM',
          location: 'AY Rwanda Headquarters'
        },
        leaders: [{
          name: 'Sarah Mukamana',
          position: 'Club Director',
          email: 'sarah@ayrwanda.org',
          phone: '+250 788 123 456',
          bio: 'Experienced youth leader with 10+ years in children ministry.',
          isMain: true
        }],
        contactInfo: {
          email: 'adventurers@ayrwanda.org',
          phone: '+250 788 123 456'
        },
        color: '#3B82F6',
        icon: '🌟',
        createdBy: adminUser._id
      },
      {
        name: 'Pathfinders',
        description: 'A club for youth ages 10-15, emphasizing outdoor skills, leadership development, and community service through camping, hiking, and adventure activities.',
        mission: 'To develop young people into responsible citizens and future leaders through outdoor education and service.',
        vision: 'To create a community of young people who are skilled, confident, and committed to serving others.',
        ageRange: { min: 10, max: 15 },
        requirements: ['Age 10-15', 'Physical fitness', 'Parental consent'],
        activities: ['Camping', 'Hiking', 'First aid training', 'Leadership workshops', 'Community service'],
        benefits: ['Leadership skills', 'Outdoor survival skills', 'Teamwork', 'Community service experience'],
        meetingSchedule: {
          frequency: 'Weekly',
          day: 'Sunday',
          time: '2:00 PM',
          location: 'AY Rwanda Headquarters'
        },
        leaders: [{
          name: 'John Nkurunziza',
          position: 'Club Director',
          email: 'john@ayrwanda.org',
          phone: '+250 788 234 567',
          bio: 'Outdoor education specialist and youth mentor.',
          isMain: true
        }],
        contactInfo: {
          email: 'pathfinders@ayrwanda.org',
          phone: '+250 788 234 567'
        },
        color: '#10B981',
        icon: '🏕️',
        createdBy: adminUser._id
      },
      {
        name: 'Ambassadors',
        description: 'A club for young adults ages 16-21, focusing on leadership development, public speaking, and community outreach through various ministry and service projects.',
        mission: 'To develop young adults into effective leaders and ambassadors for Christ in their communities.',
        vision: 'To raise a generation of young leaders who transform their communities through service and leadership.',
        ageRange: { min: 16, max: 21 },
        requirements: ['Age 16-21', 'Commitment to service', 'Leadership potential'],
        activities: ['Public speaking', 'Leadership training', 'Community outreach', 'Mentoring', 'Ministry projects'],
        benefits: ['Leadership development', 'Public speaking skills', 'Community impact', 'Mentoring experience'],
        meetingSchedule: {
          frequency: 'Weekly',
          day: 'Friday',
          time: '6:00 PM',
          location: 'AY Rwanda Headquarters'
        },
        leaders: [{
          name: 'Grace Uwimana',
          position: 'Club Director',
          email: 'grace@ayrwanda.org',
          phone: '+250 788 345 678',
          bio: 'Youth leadership expert and community development specialist.',
          isMain: true
        }],
        contactInfo: {
          email: 'ambassadors@ayrwanda.org',
          phone: '+250 788 345 678'
        },
        color: '#EF4444',
        icon: '🎯',
        createdBy: adminUser._id
      },
      {
        name: 'Master Guide',
        description: 'An advanced club for youth ages 18-30, focusing on advanced leadership skills, mentorship, and specialized training in various areas of youth ministry.',
        mission: 'To develop advanced leaders who can mentor and guide other youth in their spiritual and personal development.',
        vision: 'To create a network of skilled leaders who multiply their impact through mentoring and training others.',
        ageRange: { min: 18, max: 30 },
        requirements: ['Age 18-30', 'Previous club experience', 'Leadership commitment'],
        activities: ['Advanced leadership training', 'Mentoring programs', 'Specialized workshops', 'International exchanges'],
        benefits: ['Advanced leadership skills', 'Mentoring experience', 'International opportunities', 'Professional development'],
        meetingSchedule: {
          frequency: 'Bi-weekly',
          day: 'Saturday',
          time: '10:00 AM',
          location: 'AY Rwanda Headquarters'
        },
        leaders: [{
          name: 'David Murenzi',
          position: 'Club Director',
          email: 'david@ayrwanda.org',
          phone: '+250 788 456 789',
          bio: 'Senior youth leader with international experience in youth ministry.',
          isMain: true
        }],
        contactInfo: {
          email: 'masterguide@ayrwanda.org',
          phone: '+250 788 456 789'
        },
        color: '#8B5CF6',
        icon: '🎖️',
        createdBy: adminUser._id
      },
      {
        name: 'PCM',
        description: 'Public Campus Ministry - A specialized ministry for university students and young professionals, focusing on campus outreach, spiritual growth, and professional development.',
        mission: 'To reach and disciple university students and young professionals, helping them grow in faith while excelling in their studies and careers.',
        vision: 'To transform campuses and workplaces through the presence of committed Christian young people.',
        ageRange: { min: 18, max: 35 },
        requirements: ['University student or young professional', 'Commitment to campus ministry'],
        activities: ['Campus Bible studies', 'Professional development', 'Community service', 'Networking events'],
        benefits: ['Spiritual growth', 'Professional networking', 'Leadership opportunities', 'Community service'],
        meetingSchedule: {
          frequency: 'Weekly',
          day: 'Wednesday',
          time: '7:00 PM',
          location: 'University Campus'
        },
        leaders: [{
          name: 'Dr. Emmanuel Niyonsenga',
          position: 'Campus Director',
          email: 'emmanuel@ayrwanda.org',
          phone: '+250 788 567 890',
          bio: 'Campus ministry specialist with PhD in Theology.',
          isMain: true
        }],
        contactInfo: {
          email: 'pcm@ayrwanda.org',
          phone: '+250 788 567 890'
        },
        color: '#059669',
        icon: '🎓',
        createdBy: adminUser._id
      }
    ];

    for (const clubData of clubs) {
      const existingClub = await Club.findOne({ name: clubData.name });
      if (!existingClub) {
        await Club.create(clubData);
        console.log(`Created club: ${clubData.name}`);
      } else {
        console.log(`Club already exists: ${clubData.name}`);
      }
    }

    // 2. Create Sample Events
    console.log('Creating sample events...');
    const events = [
      {
        title: 'AY Rwanda Youth Camp 2024',
        description: 'Join us for an exciting week of spiritual growth, outdoor activities, and fellowship with youth from across Rwanda.',
        eventType: 'Camp',
        startDate: new Date('2024-12-20'),
        endDate: new Date('2024-12-27'),
        startTime: '8:00 AM',
        endTime: '6:00 PM',
        location: {
          name: 'Muhazi Youth Camp',
          address: 'Muhazi Lake, Eastern Province',
          city: 'Kigali'
        },
        organizer: {
          name: 'AY Rwanda Leadership',
          email: 'events@ayrwanda.org',
          phone: '+250 788 000 000'
        },
        capacity: 200,
        registrationDeadline: new Date('2024-12-10'),
        registrationFee: {
          amount: 50000,
          currency: 'RWF',
          includes: ['Accommodation', 'Meals', 'Activities', 'Materials']
        },
        targetAudience: 'All Youth',
        ageRange: { min: 12, max: 30 },
        isActive: true,
        isFeatured: true,
        status: 'Published',
        createdBy: adminUser._id
      }
    ];

    for (const eventData of events) {
      const existingEvent = await Event.findOne({ title: eventData.title });
      if (!existingEvent) {
        await Event.create(eventData);
        console.log(`Created event: ${eventData.title}`);
      } else {
        console.log(`Event already exists: ${eventData.title}`);
      }
    }

    // 3. Create Sample Announcements
    console.log('Creating sample announcements...');
    const announcements = [
      {
        title: 'Welcome to AY Rwanda Website!',
        content: 'We are excited to launch our new website! This platform will help us better serve our youth community with easy access to events, resources, and information.',
        type: 'General',
        priority: 'High',
        targetAudience: 'All',
        isActive: true,
        isFeatured: true,
        isPinned: true,
        createdBy: adminUser._id
      }
    ];

    for (const announcementData of announcements) {
      const existingAnnouncement = await Announcement.findOne({ title: announcementData.title });
      if (!existingAnnouncement) {
        await Announcement.create(announcementData);
        console.log(`Created announcement: ${announcementData.title}`);
      } else {
        console.log(`Announcement already exists: ${announcementData.title}`);
      }
    }

    // 4. Create Sample Verses
    console.log('Creating sample verses...');
    const verses = [
      {
        reference: 'Jeremiah 29:11',
        text: 'For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, to give you hope and a future.',
        version: 'NIV',
        book: 'Jeremiah',
        chapter: 29,
        verse: '11',
        category: 'Hope',
        theme: 'God\'s Plans for Us',
        isActive: true,
        isFeatured: true,
        isDailyVerse: true,
        featuredDate: new Date(),
        createdBy: adminUser._id
      }
    ];

    for (const verseData of verses) {
      const existingVerse = await Verse.findOne({ reference: verseData.reference });
      if (!existingVerse) {
        await Verse.create(verseData);
        console.log(`Created verse: ${verseData.reference}`);
      } else {
        console.log(`Verse already exists: ${verseData.reference}`);
      }
    }

    console.log('✅ Collections initialized successfully!');
    console.log('\n📊 Summary:');
    console.log(`- Users: ${await User.countDocuments()}`);
    console.log(`- Clubs: ${await Club.countDocuments()}`);
    console.log(`- Events: ${await Event.countDocuments()}`);
    console.log(`- Announcements: ${await Announcement.countDocuments()}`);
    console.log(`- Verses: ${await Verse.countDocuments()}`);
    console.log(`- Books: ${await Book.countDocuments()}`);

  } catch (error) {
    console.error('❌ Error initializing collections:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
initializeCollections();
