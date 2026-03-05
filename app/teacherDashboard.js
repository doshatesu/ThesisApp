import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';
import { LineChart } from 'react-native-chart-kit';
import styles from '../styles/teacher-navbar-styles';
import calendarStyles from '../styles/calendar-styles';
import teacherDashboardStyles from '../styles/teacher-dashboard-styles'; // new stylesheet

export default function TeacherDashboard() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState('');
    const [showGraph, setShowGraph] = useState(false);

  return (
    <View style={{ flex: 1, overflow: 'auto'}}>
      {/* NavBar */}
      <View style={styles.navbar}>
        <Text style={styles.siteName}>TEACHER PORTAL</Text>
        <View style={styles.navLinks}>
          <TouchableOpacity onPress={() => router.push('/teacherDashboard')}>
            <Text style={styles.link}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/class')}>
            <Text style={styles.link}>My Class</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/reports')}>
            <Text style={styles.link}>Reports</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('login')}>
            <Image
              source={require('../assets/image/teacher.png')}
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
            [selectedDate]: { selected: true, selectedColor: '#3b4957' },
          }}
        />
        {selectedDate ? (
          <Text style={calendarStyles.selectedText}>Selected: {selectedDate}</Text>
        ) : null}
      </View>

      {/* Student Difficulty Level Rectangles */}
        <View style={teacherDashboardStyles.sectionContainer}>
        <Text style={teacherDashboardStyles.sectionTitle}>Student Difficulty Level</Text>

            <View style={teacherDashboardStyles.levelCard}>
            <Text style={teacherDashboardStyles.levelTitle}>Easy</Text>
            <View style={teacherDashboardStyles.studentGrid}>
                {/* Student Card */}
                <TouchableOpacity
                style={teacherDashboardStyles.studentCard}
                onPress={() => setShowGraph(true)}// link to Juan's dashboard
                >
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Juan Dela Cruz</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 10</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: A</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-001</Text>
                </TouchableOpacity>
                {/* Modal with Line Graph */}
                <Modal visible={showGraph} transparent={true} animationType="fade">
                    <View style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0,0,0,0.5)'
                    }}>
                    <View style={{
                        backgroundColor: '#fff',
                        padding: 25,
                        borderRadius: 10,
                        alignItems: 'center'
                    }}>
                        <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 20, marginTop: 10 }}>
                        Juan Dela Cruz - Progress Track
                        </Text>

                        <LineChart
                        data={{
                            labels: ['2026-01-10', '2026-02-15', '2026-03-24'],
                            datasets: [{ data: [1, 2, 3] }],
                        }}
                        width={Dimensions.get('window').width - 100}
                        height={220}
                        yAxisInterval={1}
                        chartConfig={{
                            backgroundColor: '#f9f9f9',
                            backgroundGradientFrom: '#f0e9f5',
                            backgroundGradientTo: '#b885f1',
                            decimalPlaces: 0,
                            color: (opacity = 1) => `rgba(0, 123, 255, ${opacity})`,
                            labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
                        }}
                        bezier
                        style={{ borderRadius: 8 }}
                        />

                        <TouchableOpacity onPress={() => setShowGraph(false)}>
                        <Text style={{ marginTop: 20, color: 'black', fontSize: 15 }}>Close</Text>
                        </TouchableOpacity>
                    </View>
                    </View>
                </Modal>


                {/* Add more student cards here */}
                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>
            </View>
            </View>

            <View style={teacherDashboardStyles.levelCard}>
            <Text style={teacherDashboardStyles.levelTitle}>Moderate</Text>
            <View style={teacherDashboardStyles.studentGrid}>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

            </View>
            </View>

            <View style={teacherDashboardStyles.levelCard}>
            <Text style={teacherDashboardStyles.levelTitle}>Difficult</Text>
            <View style={teacherDashboardStyles.studentGrid}>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>


                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

                <View style={teacherDashboardStyles.studentCard}>
                <Image
                    source={require('../assets/image/student.png')}
                    style={teacherDashboardStyles.studentPic}
                />
                <Text style={teacherDashboardStyles.studentName}>Student2</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Grade: 9</Text>
                <Text style={teacherDashboardStyles.studentDetail}>Section: B</Text>
                <Text style={teacherDashboardStyles.studentDetail}>ID: 2026-002</Text>
                </View>

            </View>
            </View>
        </View>
    </View>
  );
}
