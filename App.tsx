import React, { useState } from 'react';
import {
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type User = {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
};

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#999999"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />

        {secureTextEntry && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showPassword}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

function PrimaryButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.primaryButton} onPress={onPress}>
      <Text style={styles.primaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<'signup' | 'login'>(
    'signup',
  );

  const [users, setUsers] = useState<User[]>([]);

  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  function handleRegister() {
    if (
      fullName.trim() === '' ||
      signupEmail.trim() === '' ||
      signupPassword.trim() === ''
    ) {
      Alert.alert('Error', 'Please fill all required fields.');
      return;
    }

    const newUser: User = {
      fullName: fullName,
      email: signupEmail.trim().toLowerCase(),
      dob: dob,
      phone: phone,
      password: signupPassword,
    };

    setUsers([...users, newUser]);

    setLoginEmail(signupEmail.trim().toLowerCase());
    setLoginPassword('');

    setFullName('');
    setSignupEmail('');
    setDob('');
    setPhone('');
    setSignupPassword('');

    setCurrentScreen('login');
  }

  function handleLogin() {
    const foundUser = users.find(
      user =>
        user.email === loginEmail.trim().toLowerCase() &&
        user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {currentScreen === 'signup' ? (
          // SIGN UP SCREEN
          <View style={styles.screen}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => Alert.alert('Sign Up', 'Welcome!')}
            >
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.heading}>Sign up</Text>
            <Text style={styles.subHeading}>
              Create an account to continue
            </Text>

            <InputField
              label="Full Name"
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
            />

            <InputField
              label="Email"
              placeholder="Enter your email"
              value={signupEmail}
              onChangeText={setSignupEmail}
              keyboardType="email-address"
            />

            <InputField
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              value={dob}
              onChangeText={setDob}
            />

            <InputField
              label="Phone Number"
              placeholder="Enter your phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <InputField
              label="Set Password"
              placeholder="Enter your password"
              value={signupPassword}
              onChangeText={setSignupPassword}
              secureTextEntry
            />

            <PrimaryButton title="Register" onPress={handleRegister} />

            <View style={styles.bottomTextContainer}>
              <Text style={styles.bottomText}>Already have an account? </Text>

              <TouchableOpacity onPress={() => setCurrentScreen('login')}>
                <Text style={styles.linkText}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          // LOGIN SCREEN
          <View style={styles.screen}>
            <View style={styles.logoContainer}>
              <Text style={styles.logo}>🔷 LoginApp</Text>
            </View>

            <Text style={styles.heading}>Sign in to your</Text>
            <Text style={styles.heading}>Account</Text>

            <Text style={styles.subHeading}>
              Enter your email and password to log in
            </Text>

            <InputField
              label="Email"
              placeholder="Enter your email"
              value={loginEmail}
              onChangeText={setLoginEmail}
              keyboardType="email-address"
            />

            <InputField
              label="Password"
              placeholder="Enter your password"
              value={loginPassword}
              onChangeText={setLoginPassword}
              secureTextEntry
            />

            <TouchableOpacity
              style={styles.forgotContainer}
              onPress={() => Alert.alert('Forgot Password', 'Please sign up again if needed.')}
            >
              <Text style={styles.linkText}>Forgot Password?</Text>
            </TouchableOpacity>

            <PrimaryButton title="Log in" onPress={handleLogin} />

            <View style={styles.orContainer}>
              <View style={styles.line} />
              <Text style={styles.orText}>Or</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert('Google', 'Google login is not implemented.')}
            >
              <Text style={styles.socialText}>🌐  Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert('Facebook', 'Facebook login is not implemented.')}
            >
              <Text style={styles.socialText}>ⓕ  Continue with Facebook</Text>
            </TouchableOpacity>

            <View style={styles.bottomTextContainer}>
              <Text style={styles.bottomText}>Don't have an account? </Text>

              <TouchableOpacity onPress={() => setCurrentScreen('signup')}>
                <Text style={styles.linkText}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContainer: {
    flexGrow: 1,
  },

  screen: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
  },

  backButton: {
    marginBottom: 20,
  },

  backText: {
    fontSize: 35,
    color: '#333333',
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 5,
  },

  subHeading: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 25,
  },

  inputContainer: {
    marginBottom: 17,
  },

  label: {
    fontSize: 13,
    color: '#555555',
    marginBottom: 8,
  },

  inputBox: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#222222',
    paddingVertical: 0,
  },

  showPassword: {
    color: '#777777',
    fontSize: 12,
    paddingLeft: 8,
  },

  primaryButton: {
    height: 50,
    backgroundColor: '#326BE5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  bottomTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  bottomText: {
    color: '#777777',
    fontSize: 12,
  },

  linkText: {
    color: '#326BE5',
    fontSize: 12,
    fontWeight: '600',
  },

  logoContainer: {
    marginBottom: 35,
  },

  logo: {
    color: '#326BE5',
    fontSize: 18,
    fontWeight: '700',
  },

  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 15,
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 22,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5E5',
  },

  orText: {
    marginHorizontal: 12,
    color: '#999999',
    fontSize: 12,
  },

  socialButton: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  socialText: {
    color: '#444444',
    fontSize: 14,
  },
});

export default App;