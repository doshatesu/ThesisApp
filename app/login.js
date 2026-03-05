import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import styles from '../styles/login-styles';

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const studentCreds = { email: 'student@example.com', password: '1234' };
    const teacherCreds = { email: 'teacher@example.com', password: 'abcd' };

    if (role === 'student' && email === studentCreds.email && password === studentCreds.password) {
      router.push('/studentDashboard');   // 👈 go to student dashboard
    } else if (role === 'teacher' && email === teacherCreds.email && password === teacherCreds.password) {
      router.push('/teacherDashboard');   // 👈 go to teacher dashboard
    } else {
      alert('Invalid credentials');
    }
  };


  return (
    <ImageBackground 
      source={require('../assets/image/school.jpg')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Login</Text>

          {/* Toggle between Student and Teacher */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity 
              style={[styles.toggleButton, role === 'student' && styles.activeToggle]} 
              onPress={() => setRole('student')}
            >
              <Text style={[styles.toggleText, role === 'student' && styles.activeText]}>Student</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleButton, role === 'teacher' && styles.activeToggle]} 
              onPress={() => setRole('teacher')}
            >
              <Text style={[styles.toggleText, role === 'teacher' && styles.activeText]}>Teacher</Text>
            </TouchableOpacity>
          </View>

          {/* Email and Password */}
          <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

          {/* Login Button */}
          <TouchableOpacity 
          style={[styles.button, styles.buttonHover]} 
          onPress={handleLogin} 
          > 
          <Text style={styles.buttonText}>Login</Text> 
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}