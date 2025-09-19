// Debug script to identify the exact registration issue on Vercel
import fetch from 'node-fetch';

const debugRegistration = async () => {
  console.log('🔍 Debugging Vercel Registration Issue...\n');
  
  // Test 1: Check if event exists
  console.log('1. Testing if event exists...');
  try {
    const eventResponse = await fetch('https://rum-ay-website.vercel.app/api/events/68cbb18649aa5e55a7e65bbd');
    if (eventResponse.ok) {
      const eventData = await eventResponse.json();
      console.log('✅ Event exists:', eventData.data.title);
      console.log('   Event ID:', eventData.data._id);
      console.log('   Requires Registration:', eventData.data.requiresRegistration);
    } else {
      console.log('❌ Event not found');
      return;
    }
  } catch (error) {
    console.log('❌ Error fetching event:', error.message);
    return;
  }
  
  // Test 2: Check database connection with a simple query
  console.log('\n2. Testing database connection...');
  try {
    const healthResponse = await fetch('https://rum-ay-website.vercel.app/api/health');
    if (healthResponse.ok) {
      const healthData = await healthResponse.json();
      console.log('✅ Database connection OK');
      console.log('   Status:', healthData.status);
    } else {
      console.log('❌ Database connection failed');
    }
  } catch (error) {
    console.log('❌ Health check error:', error.message);
  }
  
  // Test 3: Try registration with minimal data
  console.log('\n3. Testing registration with minimal data...');
  const minimalRegistrationData = {
    eventId: '68cbb18649aa5e55a7e65bbd',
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
    }
  };
  
  try {
    const registrationResponse = await fetch('https://rum-ay-website.vercel.app/api/registrations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(minimalRegistrationData)
    });
    
    console.log('Registration Response Status:', registrationResponse.status);
    
    if (registrationResponse.ok) {
      const registrationData = await registrationResponse.json();
      console.log('✅ Registration successful!');
      console.log('   Registration ID:', registrationData.data._id);
    } else {
      console.log('❌ Registration failed');
      console.log('   Status:', registrationResponse.status);
      console.log('   Status Text:', registrationResponse.statusText);
      
      // Get detailed error information
      const errorText = await registrationResponse.text();
      console.log('   Error Details:', errorText);
      
      // Try to parse as JSON
      try {
        const errorJson = JSON.parse(errorText);
        console.log('   Parsed Error:', JSON.stringify(errorJson, null, 2));
      } catch (e) {
        console.log('   Raw Error Text:', errorText);
      }
    }
  } catch (error) {
    console.log('❌ Registration request error:', error.message);
  }
  
  // Test 4: Check if there are any existing registrations
  console.log('\n4. Checking existing registrations...');
  try {
    const registrationsResponse = await fetch('https://rum-ay-website.vercel.app/api/registrations');
    if (registrationsResponse.ok) {
      const registrationsData = await registrationsResponse.json();
      console.log('✅ Registrations endpoint accessible');
      console.log('   Total registrations:', registrationsData.data?.length || 0);
    } else {
      console.log('❌ Cannot access registrations endpoint');
      console.log('   Status:', registrationsResponse.status);
    }
  } catch (error) {
    console.log('❌ Error accessing registrations:', error.message);
  }
  
  // Test 5: Check environment variables by testing email service
  console.log('\n5. Testing email service configuration...');
  try {
    const emailHealthResponse = await fetch('https://rum-ay-website.vercel.app/api/test/email/health');
    if (emailHealthResponse.ok) {
      const emailHealthData = await emailHealthResponse.json();
      console.log('✅ Email service configured');
      console.log('   SMTP Host:', emailHealthData.data?.smtpHost || 'Not specified');
      console.log('   SMTP Port:', emailHealthData.data?.smtpPort || 'Not specified');
    } else {
      console.log('❌ Email service not configured properly');
    }
  } catch (error) {
    console.log('❌ Email service test error:', error.message);
  }
  
  console.log('\n🔍 Debug Summary:');
  console.log('- If event exists but registration fails, the issue is likely in the registration controller');
  console.log('- If email service is not configured, this could cause registration failures');
  console.log('- Check Vercel environment variables for MONGODB_URI, JWT_SECRET, and email settings');
};

// Run the debug
debugRegistration().catch(console.error);
