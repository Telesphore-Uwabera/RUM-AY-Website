import bcrypt from 'bcryptjs';

const testPassword = async () => {
  const password = 'password123';
  const hash = '$2a$12$UrPQ0ZVnn4cp9uTrARhEPetSd28qvUMfjWoOUmWptRDgkDVt4/Oz6';
  
  console.log('Testing password comparison...');
  console.log('Password:', password);
  console.log('Hash:', hash);
  
  try {
    const result = await bcrypt.compare(password, hash);
    console.log('Password comparison result:', result);
    
    if (result) {
      console.log('✅ Password is valid!');
    } else {
      console.log('❌ Password is invalid!');
    }
  } catch (error) {
    console.error('Error comparing password:', error);
  }
};

testPassword();
