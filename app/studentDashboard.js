import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';
import { LineChart } from 'react-native-chart-kit';
import styles from '../styles/student-navbar-styles';
import calendarStyles from '../styles/calendar-styles';
import studentInfoStyles from '../styles/student-info-styles';
import studentGraphStyles from '../styles/student-graph-styles';

export default function StudentDashboard() { 
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState('');

  return (
    <View style={{ flex: 1 }}>
      {/* NavBar */}
      <View style={styles.navbar}>
        <Text style={styles.siteName}>STUDENT PORTAL</Text>
        <View style={styles.navLinks}>
          <TouchableOpacity onPress={() => router.push('/studentDashboard')}>
            <Text style={styles.link}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/grades')}>
            <Text style={styles.link}>Grades</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/profile')}>
            <Text style={styles.link}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/login')}>
            <Image
              source={require('../assets/image/student.png')}
              style={styles.profilePic}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar */}
      <View style={calendarStyles.calendarContainer}>
        <Calendar
          onDayPress={(day) => setSelectedDate(day.dateString)}
          markedDates={{
            [selectedDate]: { selected: true, selectedColor: '#007BFF' },
          }}
        />
        {selectedDate ? (
          <Text style={calendarStyles.selectedText}>Selected: {selectedDate}</Text>
        ) : null}
      </View>

      {/* Student Info Card */}
      <View style={studentInfoStyles.infoCard}>
        <Image
          source={require('../assets/image/student.png')}
          style={studentInfoStyles.infoPic}
        />
        <View style={{ marginLeft: 15 }}>
          <Text style={studentInfoStyles.infoName}>Juan Dela Cruz</Text>
          <Text style={studentInfoStyles.infoDetail}>Grade: 10</Text>
          <Text style={studentInfoStyles.infoDetail}>Section: A</Text>
          <Text style={studentInfoStyles.infoDetail}>ID: 2026-001</Text>
        </View>
      </View>

        {/* Reading Proficiency Line Graph */}
        <View style={studentGraphStyles.graphCard}>
        <Text style={studentGraphStyles.graphTitle}>Student Progress Track</Text>

        {/* Legend at the top explaining difficulty levels */}
        <View style={studentGraphStyles.topLegend}>
            <Text style={studentGraphStyles.legendText}>1 = Easy</Text>
            <Text style={studentGraphStyles.legendText}>2 = Moderate</Text>
            <Text style={studentGraphStyles.legendText}>3 = Difficult</Text>
        </View>

        <LineChart
            data={{
            labels: [
                '2026-01-10', // Easy
                '2026-02-15', // Moderate
                '2026-03-24', // Difficult
            ],
            datasets: [
                {
                data: [1, 2, 3], // numeric values for levels
                },
            ],
            }}
            width={Dimensions.get('window').width - 200}
            height={220}
            yAxisInterval={1}
            chartConfig={{
            backgroundColor: '#f9f9f9',
            backgroundGradientFrom: '#dfc0f3',
            backgroundGradientTo: '#d695f5',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 123, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
            style: {
                borderRadius: 8,
            },
            }}
            bezier
            style={{
            borderRadius: 8,
            }}
        />
        </View> 
    </View>
  );
}
