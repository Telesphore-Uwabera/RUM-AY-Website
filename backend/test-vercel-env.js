// Test script to check Vercel environment variables
import fetch from 'node-fetch';

const testEnvironmentVariables = async () => {
  console.log('🔍 Testing Vercel Environment Variables...\n');
  
  const tests = [
    {
      name: 'Health Check',
      url: 'https://rum-ay-website.vercel.app/api/health',
      method: 'GET'
    },
    {
      name: 'Email Health Check',
      url: 'https://rum-ay-website.vercel.app/api/test/email/health',
      method: 'GET'
    },
    {
      name: 'Events Endpoint',
      url: 'https://rum-ay-website.vercel.app/api/events',
      method: 'GET'
    }
  ];

  for (const test of tests) {
    try {
      console.log(`Testing: ${test.name}`);
      const response = await fetch(test.url, {
        method: test.method,
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`✅ ${test.name}: SUCCESS`);
        console.log(`   Status: ${response.status}`);
        console.log(`   Response: ${JSON.stringify(data, null, 2).substring(0, 100)}...\n`);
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
  
  console.log('🧪 Testing Registration Endpoint...');
  
  const registrationData = {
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
    const response = await fetch('https://rum-ay-website.vercel.app/api/registrations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registrationData)
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Registration Test: SUCCESS');
      console.log(`   Status: ${response.status}`);
      console.log(`   Response: ${JSON.stringify(data, null, 2)}`);
    } else {
      console.log('❌ Registration Test: FAILED');
      console.log(`   Status: ${response.status}`);
      console.log(`   Error: ${response.statusText}`);
      
      // Try to get error details
      try {
        const errorData = await response.text();
        console.log(`   Error Details: ${errorData}`);
      } catch (e) {
        console.log('   Could not retrieve error details');
      }
    }
  } catch (error) {
    console.log('❌ Registration Test: ERROR');
    console.log(`   Error: ${error.message}`);
  }
};

// Run the tests
testEnvironmentVariables().catch(console.error);
