import { StyleSheet } from 'react-native';

const studentGraphStyles = StyleSheet.create({
  graphCard: {
    backgroundColor: '#ffffff',
    marginTop: 20,
    marginHorizontal: 50,
    padding: 50,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOpacity: .6,
    shadowRadius: 30,
    elevation: 10,
  },
  graphTitle: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  topLegend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 25,
  },
  legendText: {
    fontSize: 18,
    color: '#555',
    fontWeight: '600',
  },
});

export default studentGraphStyles;
