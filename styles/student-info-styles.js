import { StyleSheet } from 'react-native';

const studentInfoStyles = StyleSheet.create({
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginHorizontal: 50,   // 👈 same as calendar
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOpacity: .6,
    shadowRadius: 30,
    elevation: 10,
  },
  infoPic: {
    width: 60,
    height: 60,
  },
  infoName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  infoDetail: {
    fontSize: 14,
    color: '#555',
  },
});

export default studentInfoStyles;
