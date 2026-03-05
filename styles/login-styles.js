import { StyleSheet } from 'react-native';

const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,  // covers the whole background
    backgroundColor: 'rgba(255,255,255,0.3)', // white transparent overlay
  },


  card: {
    width: 400,
    padding: 30,
    backgroundColor: '#ffffff5e',
    borderRadius: 12,
    shadowColor: '#000000a6',
    shadowOpacity: .5,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: '#ddd',
    borderRadius: 50,
    overflow: 'hidden',
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#3b4957',
  },
  toggleText: {
    color: '#333',
    fontWeight: '600',
  },
  activeText: {
    color: '#fff',
  },
  button: {
    backgroundColor: '#007BFF',
    borderRadius: 50,
    width: 125,
    left: 110,
    paddingVertical: 12,
    alignItems: 'center',
    cursor: 'pointer',
  },

  buttonHover: { 
    ':hover': { 
        backgroundColor: '#0056b3', 
    },
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default loginStyles;