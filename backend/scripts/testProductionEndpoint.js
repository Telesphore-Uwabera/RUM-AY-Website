import fetch from 'node-fetch';

const testProductionEndpoint = async () => {
  try {
    const bookId = '68cac688551020df82617a19';
    const endpoint = `https://ayrwandadmin.onrender.com/api/library/${bookId}/stream`;
    
    console.log('Testing production endpoint:', endpoint);
    
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('Error response:', errorText);
      
      try {
        const errorJson = JSON.parse(errorText);
        console.log('Parsed error:', JSON.stringify(errorJson, null, 2));
      } catch (e) {
        console.log('Could not parse error as JSON');
      }
    } else {
      console.log('✅ Endpoint is working!');
    }
    
  } catch (error) {
    console.error('❌ Error testing endpoint:', error.message);
  }
};

// Run the test
testProductionEndpoint();
