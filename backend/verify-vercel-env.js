// Script to verify all Vercel environment variables are working
import fetch from 'node-fetch';

const verifyEnvironmentVariables = async () => {
  console.log('🔍 Verifying Vercel Environment Variables...\n');
  
  const tests = [
    {
      name: 'Health Check (Database)',
      url: 'https://rum-ay-website.vercel.app/api/health',
      method: 'GET',
      expected: 'database.connected: true'
    },
    {
      name: 'Email Service Health',
      url: 'https://rum-ay-website.vercel.app/api/test/email/health',
      method: 'GET',
      expected: 'SMTP configuration'
    },
    {
      name: 'Events Endpoint',
      url: 'https://rum-ay-website.vercel.app/api/events',
      method: 'GET',
      expected: 'events data'
    },
    {
      name: 'Specific Event',
      url: 'https://rum-ay-website.vercel.app/api/events/68cbb18649aa5e55a7e65bbd',
      method: 'GET',
      expected: 'event details'
    }
  ];

  console.log('Running basic connectivity tests...\n');
  
  for (const test of tests) {
    try {
      const response = await fetch(test.url, { method: test.method });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`✅ ${test.name}: SUCCESS`);
        console.log(`   Status: ${response.status}`);
        
        // Show relevant data
        if (test.name.includes('Health')) {
          console.log(`   Database: ${data.database?.connected ? 'Connected' : 'Not Connected'}`);
          console.log(`   Email: ${data.emailService ? 'Configured' : 'Not Configured'}`);
        } else if (test.name.includes('Event')) {
          console.log(`   Event Title: ${data.data?.title || 'N/A'}`);
          console.log(`   Requires Registration: ${data.data?.requiresRegistration || 'N/A'}`);
        }
        console.log('');
      } else {
        console.log(`❌ ${test.name}: FAILED`);
        console.log(`   Status: ${response.status}`);
        console.log(`   Error: ${response.statusText}\n`);
      }
    } catch (error) {
      console.log(`❌ ${test.name}: ERROR`);
      console.log(`   Error: ${error.message}\n`);
    }
  }
  
  console.log('🧪 Testing Registration with Environment Variables...\n');
  
  const registrationData = {
    eventId: '68cbb18649aa5e55a7e65bbd',
    registrationData: {
      fullName: 'Environment Test User',
      email: 'env-test@example.com',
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
    console.log('Attempting registration...');
    const response = await fetch('https://rum-ay-website.vercel.app/api/registrations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registrationData)
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('🎉 REGISTRATION SUCCESS!');
      console.log(`   Status: ${response.status}`);
      console.log(`   Registration ID: ${data.data?._id || 'N/A'}`);
      console.log(`   Message: ${data.message || 'N/A'}`);
    } else {
      console.log('❌ Registration failed');
      console.log(`   Status: ${response.status}`);
      console.log(`   Status Text: ${response.statusText}`);
      
      const errorText = await response.text();
      console.log(`   Error Details: ${errorText}`);
      
      try {
        const errorJson = JSON.parse(errorText);
        console.log(`   Parsed Error:`, JSON.stringify(errorJson, null, 2));
      } catch (e) {
        console.log(`   Raw Error: ${errorText}`);
      }
    }
  } catch (error) {
    console.log('❌ Registration request error:', error.message);
  }
  
  console.log('\n📋 Summary:');
  console.log('- If all tests pass, your environment variables are correctly configured');
  console.log('- If registration fails, check the error details above');
  console.log('- Make sure all environment variables are set in Vercel dashboard');
  console.log('- Redeploy after adding environment variables');
};

// Run the verification
verifyEnvironmentVariables().catch(console.error);
