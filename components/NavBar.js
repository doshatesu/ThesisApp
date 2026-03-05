import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function NavBar() {
  const router = useRouter();

  return (
    <View style={styles.navbar}>
      <TouchableOpacity onPress={() => router.push('/studentDashboard')}>
        <Text style={styles.link}>Student</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push('/teacherDashboard')}>
        <Text style={styles.link}>Teacher</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push('/settings')}>
        <Text style={styles.link}>Settings</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push('/')}>
        <Text style={styles.link}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#3b4957',
    paddingVertical: 12,
  },
  link: {
    color: '#fff',
    fontWeight: '600',
  },
});
