# Role-Based Navigation System

This document explains how the role-based navigation system works in the Anzen Mobile App.

## Overview

The app implements a role-based navigation system that provides different user interfaces and navigation flows based on the user's role (Student, Teacher, Security Personnel, Parent/Guardian).

## Architecture

### 1. Authentication Context (`contexts/AuthContext.js`)

The `AuthContext` manages user authentication state and provides:
- User login/logout functionality
- User role management
- Persistent storage of user data using AsyncStorage
- Authentication state across the app

**Key Functions:**
- `login(userData)` - Authenticates user and stores data
- `logout()` - Clears user data and logs out
- `getUserRole()` - Returns current user's role
- `isAuthenticated()` - Checks if user is logged in

### 2. Role-Specific Navigators

Each user role has its own navigator:

#### General User Navigator (`navigation/GeneralUserNavigator.js`)
- For Students and Teachers
- Screens: Home, Events, Notifications, Violations, Profile

#### Security Navigator (`navigation/SecurityNavigator.js`)
- For Security Personnel
- Screens: Home, Gate Selection, Security Actions, Violation Details, Person Details

#### Parent/Guardian Navigator (`navigation/ParentGuardianNavigator.js`)
- For Parents and Guardians
- Screens: Home, Notifications, Profile, Violations

### 3. Role-Specific Bottom Tab Bars

Each role has a customized bottom tab bar:

- `GeneralUserBottomTabBar.js` - 5 tabs for general users
- `SecurityBottomTabBar.js` - 5 tabs for security personnel
- `ParentGuardianBottomTabBar.js` - 4 tabs for parents/guardians

## User Roles

### 1. Student (`student`)
- Access to: Home, Events, Notifications, Violations, Profile
- Can view their attendance, violations, and announcements

### 2. Teacher (`teacher`)
- Same access as students
- Additional features can be added for teacher-specific functionality

### 3. Security Personnel (`security`)
- Access to: Home, Gate Selection, Security Actions, Violations, Person Details
- Can manage gate access, record violations, view person details

### 4. Parent/Guardian (`parent` or `guardian`)
- Access to: Home, Notifications, Violations, Profile
- Can view their child's violations and notifications

## Implementation Details

### Main App Structure (`App.js`)

```javascript
export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
```

The `AppNavigator` component checks authentication state and renders the appropriate navigator:

```javascript
const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null; // Loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          // Role-based navigation
          <>
            {user.role === 'student' || user.role === 'teacher' ? (
              <Stack.Screen name="GeneralUser" component={GeneralUserNavigator} />
            ) : user.role === 'security' ? (
              <Stack.Screen name="Security" component={SecurityNavigator} />
            ) : user.role === 'parent' || user.role === 'guardian' ? (
              <Stack.Screen name="ParentGuardian" component={ParentGuardianNavigator} />
            ) : (
              <Stack.Screen name="GeneralUser" component={GeneralUserNavigator} />
            )}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

### Login Process

1. User selects their role (Student, Teacher, Security)
2. User enters credentials or uses Google/ADNU GBOX sign-in
3. `login()` function creates user data object with role information
4. User data is stored in AsyncStorage
5. App automatically navigates to role-specific interface

### User Data Structure

```javascript
const userData = {
  id: 'user_id',
  role: 'student', // 'student', 'teacher', 'security', 'parent', 'guardian'
  name: 'User Name',
  email: 'user@adnu.edu.ph',
  remember: true,
  authProvider: 'google' // optional
};
```

## Usage Examples

### Adding Logout Functionality to Screens

```javascript
import { useAuth } from '../../contexts/AuthContext';

const YourScreen = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  return (
    <View>
      <TouchableOpacity onPress={handleLogout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Accessing User Information

```javascript
import { useAuth } from '../../contexts/AuthContext';

const YourScreen = () => {
  const { user, getUserRole, isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    return <Text>Please login</Text>;
  }

  return (
    <View>
      <Text>Welcome, {user.name}!</Text>
      <Text>Role: {getUserRole()}</Text>
      <Text>Email: {user.email}</Text>
    </View>
  );
};
```

### Adding New Screens to Role Navigators

To add a new screen to a specific role:

1. Create the screen component
2. Add it to the appropriate navigator file
3. Update the bottom tab bar if needed

Example for General User Navigator:

```javascript
// In GeneralUserNavigator.js
<Stack.Screen 
  name="NewScreen" 
  component={NewScreenComponent}
/>
```

## Installation Requirements

Make sure to install the required dependency:

```bash
npm install @react-native-async-storage/async-storage
```

## Security Considerations

1. **Role Validation**: Always validate user roles on the server side
2. **Token Management**: Implement proper JWT or session management
3. **Data Persistence**: Sensitive data should not be stored in AsyncStorage
4. **Logout**: Always clear sensitive data on logout

## Future Enhancements

1. **Role Permissions**: Add granular permissions within roles
2. **Dynamic Navigation**: Load navigation structure from server
3. **Multi-role Users**: Support users with multiple roles
4. **Role Switching**: Allow users to switch between roles if they have multiple

## Troubleshooting

### Common Issues

1. **Navigation not working**: Check if AuthProvider wraps the entire app
2. **User data not persisting**: Ensure AsyncStorage is properly installed
3. **Role not recognized**: Verify role names match exactly in all files
4. **Logout not working**: Check if logout function is properly called

### Debug Tips

1. Use `console.log(user)` to check user data
2. Check AsyncStorage with `AsyncStorage.getItem('userData')`
3. Verify navigation structure in React Navigation DevTools
4. Check authentication state with `isAuthenticated()`

## File Structure

```
sources/
├── contexts/
│   └── AuthContext.js
├── navigation/
│   ├── GeneralUserNavigator.js
│   ├── SecurityNavigator.js
│   └── ParentGuardianNavigator.js
├── components/
│   ├── GenralUserBottomTabBar.js
│   ├── SecurityBottomTabBar.js
│   └── ParentGuardianBottomTabBar.js
├── screens/
│   ├── auth/
│   │   └── login.js
│   ├── general-user/
│   ├── security-personnel/
│   └── Parent-Guardian/
└── App.js
```
