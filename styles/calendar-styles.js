import { StyleSheet } from 'react-native';

const calendarStyles = StyleSheet.create({
  calendarContainer: {
    marginTop: 30,
    marginHorizontal: 50,   // 👈 matches infoCard
  },
  selectedText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default calendarStyles;
