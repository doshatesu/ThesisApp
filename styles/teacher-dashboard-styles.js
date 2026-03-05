import { StyleSheet } from 'react-native';

const teacherDashboardStyles = StyleSheet.create({

    sectionContainer: {
    marginTop: 30,
    marginHorizontal: 30,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOpacity: .6,
    shadowRadius: 30,
    elevation: 10,
    },
    sectionTitle: {
    fontSize: 35,
    fontWeight: '700',
    marginBottom: 30,
    marginTop: 30,
    textAlign: 'center',
    color: '#222',
    },

  levelCard: {
    backgroundColor: '#afbbcf',
    marginTop: 15,
    marginHorizontal: 30,
    padding: 30,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
    studentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',       // allows multiple rows
    justifyContent: 'flex-start', // keep cards aligned left
    },

    studentCard: {
    width: '24%',           // 4 cards per row
    backgroundColor: '#fff',
    marginBottom: 15,
    marginRight: '1%',      // small gap between cards
    padding: 10,
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOpacity: .6,
    shadowRadius: 30,
    elevation: 10,
    alignItems: 'center',
    },

  studentPic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  studentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  studentDetail: {
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },
});

export default teacherDashboardStyles;
