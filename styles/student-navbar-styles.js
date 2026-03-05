import { StyleSheet } from 'react-native';

const studentStyles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderBottomColor: '#000000',
    borderLeftColor: '#00000000',
    borderRightColor: '#00000000',
    borderTopColor: '#00000000',
    borderWidth: 2,
  },
  siteName: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#000000',
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  link: {
    marginHorizontal: 25,
    color: '#000000',
    fontWeight: '600',
    fontSize: 16,
  },
  profilePic: {
    width: 35,
    height: 35,
    borderRadius: 18,
    marginLeft: 15,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: '#000000',
  },
});

export default studentStyles;
